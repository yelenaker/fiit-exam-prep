// Run: node test.js — generates many questions per topic and checks their shape, then checks the calculations on known values.
const vm = require('vm'), fs = require('fs'), assert = require('assert');
const run = s => vm.runInThisContext(s);
for (const f of ['lib', 'content-arch', 'content-data', 'content-soft', 'content-more', 'abbr', 'words', 'gen']) vm.runInThisContext(fs.readFileSync(`${__dirname}/js/${f}.js`, 'utf8'), {filename: f});
const N = +process.argv[2] || 300;
run(`globalThis.X = {TOPICS, GENS, makers, isRight, bin, twos, faults, closure, bst, walk, heapIns, joinCount, edges, graphRun, ip4, maskOf, ABBR, abbrOf, WORDS, newWords, mk, fmt, lk: L}`);
const texts = o => o == null ? [] : typeof o === 'string' ? [o] : [o.en, o.ru, o.sk];
function check(q, where) {
  const fail = m => assert.fail(`${where}: ${m}\n${JSON.stringify(q, null, 1)}`);
  for (const s of [q.q, q.code, q.expl, ...q.opts.flatMap(o => [o.t, o.why])].flatMap(texts)) if (typeof s !== 'string' || !s.trim() || (where.includes('generator') ? /undefined|NaN|\[object|Infinity/ : /\[object/).test(s)) fail('bad text: ' + s);
  if (!q.q || q.opts.length < 2) fail('too few options');
  const right = q.opts.filter(o => o.ok).length;
  if (q.multi ? right < 1 : right !== 1) fail('right answers: ' + right);
  for (const l of ['en', 'ru', 'sk']) if (new Set(q.opts.map(o => typeof o.t === 'string' ? o.t : o.t[l])).size !== q.opts.length) fail('duplicate options in ' + l);
  if (!X.isRight(q, q.open ?? q.opts.flatMap((o, i) => o.ok ? [i] : []))) fail('right answer is not accepted');
}
let two = {}, total = 0;
for (const id in X.TOPICS) {
  const ms = X.makers(id);
  for (const l of [1, 2, 3]) assert(ms.some(m => m.level === l), `${id} has no level ${l}`);
  ms.forEach((m, i) => { for (let k = 0; k < 40; k++, total++) check(m.make(), `${id} maker ${i}`); });
  (X.GENS[id] || []).forEach((g, i) => { for (let k = 0; k < N; k++, total++) { const q = g.make(); check(q, `${id} generator ${i}`); if (q.opts.length < 4) two[`${id}#${i}:${q.opts.length}`] = 1; } });
  const T = X.TOPICS[id];
  assert(T.no.every(s => s.why), id + ': a false statement has no correction');
}
assert.equal(X.twos(-37), '1101 1011');
assert.equal(X.faults([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2], 3, 'FIFO'), 10);
assert.equal(X.faults([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2], 3, 'LRU'), 9);
assert.equal(X.closure(['A'], [[['A'], ['B']], [['B'], ['C']], [['D'], ['E']]]), 'ABC');
assert.deepEqual(X.walk.post(X.bst([5, 3, 8, 1, 4])), [1, 4, 3, 8, 5]);
assert.deepEqual(X.heapIns([5, 3, 8, 1]), [1, 3, 8, 5]);
assert.deepEqual(['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'].map(t => X.joinCount([1, 2, 2, null], [2, 3], t)), [2, 4, 3, 5, 8]);
assert.deepEqual(X.edges([{t: 1, x: 'A', o: 'R'}, {t: 2, x: 'A', o: 'W'}, {t: 1, x: 'A', o: 'W'}]), ['T1 → T2', 'T2 → T1']);
assert.equal(X.ip4((0xC0A8014D & X.maskOf(26)) >>> 0), '192.168.1.64');
const op = {open: '2.33', opts: []};
assert(X.isRight(op, '2,33') && X.isRight(op, '2.333') && !X.isRight(op, '2.4') && !X.isRight({open: '1101 1011', opts: []}, '11011010') && X.isRight({open: '1101 1011', opts: []}, '11011011') && !X.isRight(op, ''));
console.log(`ok: ${total} questions checked;  fewer than 4 options in: ${Object.keys(two).join(' ') || 'none'}`);
// Every abbreviation in the texts must be explained. The list holds SQL keywords, class names and formula letters.
const plain = new Set(`ADD ALL ALTER AND AT ATÚ AVG BY CASCADE CHECK COMMIT COMMITTED COUNT CRASH CREATE CROSS DECIMAL DELETE DISTINCT DROP EXCEPT EXISTS FROM FULL GRANT GROUP HAVING IN INNER INSERT INSERTs INSTANCE INTEGER INTERSECT IS JOIN JOINs KEY LEFT LIMIT LOAD NOT NULL OK ON OR ORDER OUT PRIMARY READ REFERENCES REPEATABLE RESTRICT REVOKE ROLLBACK SELECT SERIALIZABLE SET SUM SYSCALL TABLE TRUNCATE UNCOMMITTED UNION UNIQUE UNKNOWN UPDATE VIEW WHERE XZ YZ ArrayList EBook MongoDB MySqlDatabase OrderItems PostgreSQL`.split(' '));
const known = new Set(X.ABBR.flatMap(x => x.names)), lost = new Set();
for (const t of Object.values(X.TOPICS)) for (const w of JSON.stringify([t.theory, t.terms, t.yes, t.no, t.quiz, t.pools]).replace(/<[^>]+>/g, ' ').match(/[\p{L}\d²]+/gu)) if (/\p{Lu}[\p{Ll}\d²]*\p{Lu}/u.test(w) && !/^0x/.test(w) && ![w, w.replace(/s$/, '')].some(v => known.has(v) || plain.has(v))) lost.add(t.id + ':' + w);
assert.deepEqual([...lost], []);
assert.equal(new Set(X.ABBR.map(x => x.full)).size, X.ABBR.length);
for (const x of X.ABBR) assert([x.def.en, x.def.ru, x.def.sk].every(Boolean) && Object.values(X.TOPICS).some(t => X.abbrOf(t.id).includes(x)), 'abbreviation ' + x.names[0]);
const shown = Object.keys(X.TOPICS).flatMap(id => Object.values(X.newWords(id)).flat());
for (const w of X.WORDS) assert([w.name, w.def].every(o => o.en && o.ru && o.sk) && shown.some(s => s.name === w.name), 'word ' + w.name.en);
assert(shown.every(w => w.def.ru && w.def.sk));
console.log(`ok: ${X.ABBR.length} abbreviations, ${X.WORDS.length} words`);
// Every page of theory must render its pictures in all languages.
run(`globalThis.lang='ru';globalThis.esc=String;globalThis.tr=o=>typeof o==='string'?o:o[lang]`);
run(fs.readFileSync(`${__dirname}/js/diagrams.js`, 'utf8') + ';globalThis.D=DIAGRAMS');
for (const l of ['en', 'ru', 'sk']) { lang = l; for (const t of Object.values(X.TOPICS)) for (const x of t.theory) if (x.k === 'd') assert(D[x.v] && !/undefined|NaN/.test(D[x.v]()), 'diagram ' + x.v); }
console.log('ok: diagrams');
// Runnable examples and widgets.
run(fs.readFileSync(`${__dirname}/js/live.js`, 'utf8') + ';Object.assign(X, {EXAMPLES, WIDGETS, pageSteps, sortSteps, cpm, candidateKeys, parseFds, serialOrder})');
const used = Object.values(X.TOPICS).flatMap(t => t.theory);
assert.deepEqual(used.filter(x => x.k === 'r').map(x => x.v).sort(), Object.keys(X.EXAMPLES).sort());
assert.deepEqual(used.filter(x => x.k === 'w').map(x => x.v).sort(), Object.keys(X.WIDGETS).sort());
for (const l of ['en', 'ru', 'sk']) { lang = l; for (const [n, w] of Object.entries(X.WIDGETS)) { const h = w.out(Object.fromEntries(w.f.map(([k, , d]) => [k, d]))); assert(!/undefined|NaN|\[object/.test(h), 'widget ' + n + ': ' + h); } }
const refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], miss = (n, a) => X.pageSteps(refs, n, a).filter(s => !s.hit).length;
assert.deepEqual([miss(3, 'FIFO'), miss(4, 'FIFO'), miss(3, 'LRU'), miss(3, 'OPT')], [9, 10, 10, 7]); // Bélády's anomaly
for (const g of ['bubble', 'selection', 'insertion', 'quick']) for (let i = 0; i < 200; i++) { const a = Array.from({length: 1 + i % 9}, () => Math.floor(Math.random() * 20)); assert.deepEqual(X.sortSteps(a, g).at(-1).a, [...a].sort((x, y) => x - y), g); }
assert.deepEqual(X.cpm({A: {d: 3, after: []}, B: {d: 2, after: ['A']}, C: {d: 4, after: ['A']}, D: {d: 5, after: ['B']}, E: {d: 2, after: ['C', 'D']}}).rows.map(r => r.slack), [0, 0, 3, 0, 0]);
assert.throws(() => X.cpm({A: {d: 1, after: ['B']}, B: {d: 1, after: ['A']}}));
assert.deepEqual(X.candidateKeys([...'SCT'], X.parseFds('SC->T; T->C')).sort(), ['CS', 'ST']);
assert.equal(X.serialOrder([{t: 1, x: 'A', o: 'R'}, {t: 2, x: 'A', o: 'W'}, {t: 1, x: 'A', o: 'W'}]), null);
assert.deepEqual(X.serialOrder([{t: 2, x: 'A', o: 'R'}, {t: 1, x: 'A', o: 'W'}]), [2, 1]);
assert.match(X.WIDGETS.subnet.out({ip: '192.168.1.77', p: '26'}), /192\.168\.1\.126/);
assert.match(X.WIDGETS.adder.out({a: '100', b: '50', w: '8'}), /C = 0, V = 1/);
console.log('ok: widgets');
// The programs themselves, when Python is installed.
const py = c => require('child_process').spawnSync('python', ['-I', '-X', 'utf8', '-c', c], {encoding: 'utf8', timeout: 20000});
if (py('print(1)').stdout?.trim() !== '1') console.log('skipped: programs (no Python)');
else {
  const expect = {machine: /memory\[7\] = 42/, numbers: /signed: -106  unsigned: 150/, predictor: /correct: 12 of 15/, ioload: /12\.50%[^]*0\.037%/, race: /got 100/, search: /linear: 1000  binary: 10/, graph: /BFS \(queue\): A B C D E F\nDFS \(stack\): A B D C E F/, fib: /6765  calls: 21891/, unittest: /FAIL 75/, observer: /screen: 25 C\s*$/, sqljoin: /Leo\|None/, sqlnull: /0\n2\n/, sqlgroup: /C\|95/, sqlabove: /Ema[^]*Eva[^]*Ema/, sqltx: /inside\|Eva\|30[^]*after\|Eva\|100/};
  const sql = c => 'import sqlite3, re\ndb = sqlite3.connect(":memory:", isolation_level=None)\nfor s in re.sub(r"--.*", "", ' + JSON.stringify(c) + ').split(";"):\n  for r in db.execute(s): print("|".join(map(str, r)))';
  for (const [n, [kind, , , code]] of Object.entries(X.EXAMPLES)) { const r = py(kind === 'sql' ? sql(code) : code.trim()); assert(r.status === 0 && r.stdout.trim(), n + ': ' + r.stderr); if (expect[n]) assert.match(r.stdout.replace(/\r/g, ''), expect[n], n); }
  console.log('ok: programs');
}
