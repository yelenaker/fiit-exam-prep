// Run: node test.js — generates many questions per topic and checks their shape, then checks the calculations on known values.
const vm = require('vm'), fs = require('fs'), assert = require('assert');
const run = s => vm.runInThisContext(s);
for (const f of ['lib', 'content-arch', 'content-data', 'content-soft', 'gen']) vm.runInThisContext(fs.readFileSync(`${__dirname}/js/${f}.js`, 'utf8'), {filename: f});
const N = +process.argv[2] || 300;
run(`globalThis.X = {TOPICS, GENS, makers, isRight, bin, twos, faults, closure, bst, walk, heapIns, joinCount, edges, graphRun, ip4, maskOf, mk, fmt, lk: L}`);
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
// Every page of theory must render its pictures in all languages.
run(`globalThis.lang='ru';globalThis.esc=String;globalThis.tr=o=>typeof o==='string'?o:o[lang]`);
run(fs.readFileSync(`${__dirname}/js/diagrams.js`, 'utf8') + ';globalThis.D=DIAGRAMS');
for (const l of ['en', 'ru', 'sk']) { lang = l; for (const t of Object.values(X.TOPICS)) for (const x of t.theory) if (x.k === 'd') assert(D[x.v] && !/undefined|NaN/.test(D[x.v]()), 'diagram ' + x.v); }
console.log('ok: diagrams');
