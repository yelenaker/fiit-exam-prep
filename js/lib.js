// Shared helpers, content parser and question builders. Loaded by the page and by test.js.
const L = (en, ru = en, sk = en) => ({en, ru, sk});
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[rnd(0, a.length - 1)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const fmt = x => String(+x.toFixed(2));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const PARTS = {
  a: L('Computer architecture', 'Архитектура компьютеров', 'Architektúra počítačov'),
  d: L('Data processing', 'Обработка данных', 'Spracovanie údajov'),
  s: L('Software development', 'Разработка ПО', 'Vývoj softvéru'),
};
const TOPICS = {};
const GENS = {};
const G = (id, level, make) => (GENS[id] ||= []).push({level, make});

// Fields are "en | ru | sk"; a single field, or "=", repeats the English text.
const split3 = s => { const [en, ru, sk] = s.split(' | ').map(x => x.trim()); return L(en, !ru || ru === '=' ? en : ru, !sk || sk === '=' ? en : sk); };

/* One line per item, first characters give the kind:
   theory:  h heading, p paragraph, l list item, c code, d diagram, th / tr table row (cells split by " ; "),
            r runnable example, w widget (js/live.js), ^ go to the end of the section with this English heading
   facts:   T term + definition, + true statement, - false statement, > explanation of the line above
   quiz:    ?level question, * right option, x wrong option
   sorting: % question, = key | category, @ key | item */
function topic(id, title, src) {
  TOPICS[id] = {id, title: split3(title), theory: [], terms: [], yes: [], no: [], quiz: [], pools: []};
  more(id, src);
}

// Adds lines to an existing topic; theory goes to the end or after the section chosen with ^.
function more(id, src) {
  const t = TOPICS[id], put = x => t.theory.splice(pos++, 0, x);
  let last, pos = t.theory.length;
  for (const line of src.split('\n')) {
    if (!line.trim()) continue;
    const at = line.indexOf(' '), k = line.slice(0, at), v = line.slice(at + 1);
    if (['h', 'p', 'l', 'th', 'tr'].includes(k)) put({k, v: split3(v)});
    else if ('cdrw'.includes(k)) put({k, v});
    else if (k === '^') {
      const i = t.theory.findIndex(x => x.k === 'h' && x.v.en === v), n = t.theory.findIndex((x, j) => j > i && x.k === 'h');
      if (i < 0) throw Error(id + ': no section ' + v);
      pos = n < 0 ? t.theory.length : n;
    }
    else if (k === 'T') { const f = v.split(' | '); t.terms.push({term: split3(f.slice(0, 3).join(' | ')), def: split3(f.slice(3).join(' | '))}); }
    else if (k === '+') t.yes.push(last = {t: split3(v)});
    else if (k === '-') t.no.push(last = {t: split3(v)});
    else if (k === '>') last.why = split3(v);
    else if (k[0] === '?') t.quiz.push(last = {level: +k[1], q: split3(v), opts: []});
    else if (k === '*' || k === 'x') last.opts.push({t: split3(v), ok: k === '*'});
    else if (k === '%') t.pools.push({q: split3(v), cats: {}, items: []});
    else if (k === '=' || k === '@') {
      const i = v.indexOf(' | '), key = v.slice(0, i), text = split3(v.slice(i + 3)), p = t.pools.at(-1);
      k === '=' ? p.cats[key] = text : p.items.push({key, t: text});
    } else throw Error(id + ': bad line: ' + line);
  }
}

// Build a question from a right answer and wrong candidates; numeric answers get extra distractors when too few differ.
function mk(q, ans, wrong, expl, {code, open, fill} = {}) {
  const opts = [{t: ans, ok: true}], add = w => { if (opts.length < 4 && !opts.some(o => same(o.t, w))) opts.push({t: w, ok: false}); };
  const norm = x => typeof x === 'number' ? fmt(x) : x;
  opts[0].t = norm(ans);
  const isNum = typeof opts[0].t === 'string' && /^-?\d+(\.\d+)?$/.test(opts[0].t);
  wrong.map(norm).forEach(add);
  for (let i = 0; opts.length < 4 && i < 200; i++) {
    if (fill) add(norm(fill()));
    else if (isNum) { const n = +opts[0].t; add(Number.isInteger(n) ? String(Math.max(n < 0 ? -1e9 : 0, n + rnd(-5, 5))) : fmt(n * (0.5 + Math.random()))); }
    else break;
  }
  return {q, code, expl, open: open && Math.random() < 0.35 ? opts[0].t : undefined, opts: shuffle(opts)};
}

const ASK = {
  term: L('Which term matches this description?', 'Какой термин соответствует описанию?', 'Ktorý pojem zodpovedá opisu?'),
  def: L('Which description is right for this term?', 'Какое описание подходит к термину?', 'Ktorý opis zodpovedá pojmu?'),
  abbr: L('What does this abbreviation stand for?', 'Как расшифровывается сокращение?', 'Čo znamená táto skratka?'),
  tf: L('Is this statement true?', 'Верно ли утверждение?', 'Je toto tvrdenie pravdivé?'),
  one: L('Which statement is correct?', 'Какое утверждение верно?', 'Ktoré tvrdenie je správne?'),
  not: L('Which statement is INCORRECT?', 'Какое утверждение НЕВЕРНО?', 'Ktoré tvrdenie je NESPRÁVNE?'),
  all: L('Select all correct statements.', 'Выберите все верные утверждения.', 'Vyberte všetky správne tvrdenia.'),
  which: L('Which item belongs to:', 'Что относится к категории:', 'Čo patrí do kategórie:'),
  yes: L('True', 'Верно', 'Pravda'), no: L('False', 'Неверно', 'Nepravda'),
};
const join = (a, b, sep = '\n') => { const s = x => typeof x === 'string' ? L(x) : x; a = s(a); b = s(b); return L(a.en + sep + b.en, a.ru + sep + b.ru, a.sk + sep + b.sk); };

// Every way to make a question for a topic: {level, weight, make}.
function makers(id) {
  const t = TOPICS[id], good = s => ({t: s.t, ok: true}), bad = s => ({t: s.t, ok: false, why: s.why});
  const flip = o => ({...o, ok: !o.ok});
  const out = [
    {level: 1, w: 2, make: () => { const [r, ...o] = sample(t.terms, 4); return {q: join(ASK.term, r.def, '\n\n'), opts: shuffle([{t: r.term, ok: true}, ...o.map(x => ({t: x.term, ok: false, why: x.def}))])}; }},
    {level: 1, w: 2, make: () => { const [r, ...o] = sample(t.terms, 4); return {q: join(ASK.def, r.term, '\n\n'), opts: shuffle([{t: r.def, ok: true}, ...o.map(x => ({t: x.def, ok: false, why: x.term}))])}; }},
    {level: 1, w: 2, make: () => { const v = Math.random() < .5, s = pick(v ? t.yes : t.no); return {q: join(ASK.tf, s.t, '\n\n'), opts: [{t: ASK.yes, ok: v}, {t: ASK.no, ok: !v}], expl: s.why}; }},
    {level: 2, w: 3, make: () => ({q: ASK.one, opts: shuffle([good(pick(t.yes)), ...sample(t.no, 3).map(bad)])})},
    {level: 2, w: 2, make: () => ({q: ASK.not, opts: shuffle([bad(pick(t.no)), ...sample(t.yes, 3).map(good)]).map(flip)})},
    {level: 3, w: 4, make: () => { const n = rnd(2, 3); return {q: ASK.all, multi: true, opts: shuffle([...sample(t.yes, n).map(good), ...sample(t.no, 5 - n).map(bad)])}; }},
  ];
  if (abbrOf(id).length) out.push({level: 1, w: 2, make: () => { const x = pick(abbrOf(id)), o = sample(ABBR.filter(y => y !== x), 3); return {q: join(ASK.abbr, x.names[0], '\n\n'), opts: shuffle([x, ...o].map(y => ({t: y.full, ok: y === x, why: y === x ? undefined : y.names[0]}))), expl: x.def}; }});
  for (const level of [1, 2, 3]) {
    const qs = t.quiz.filter(q => q.level === level), gs = (GENS[id] || []).filter(g => g.level === level);
    if (qs.length) out.push({level, w: 2, make: () => { const x = pick(qs); return {q: x.q, opts: shuffle(x.opts), expl: x.why}; }});
    if (gs.length) out.push({level, w: 6, make: () => pick(gs).make()});
  }
  for (const p of t.pools) {
    const keys = Object.keys(p.cats);
    out.push({level: 1, w: 2, make: () => { const it = pick(p.items), ks = [it.key, ...sample(keys.filter(k => k !== it.key), 3)]; return {q: join(p.q, it.t, '\n\n'), opts: shuffle(ks.map(k => ({t: p.cats[k], ok: k === it.key})))}; }});
    out.push({level: 2, w: 2, make: () => { const it = pick(p.items), o = sample(p.items.filter(x => x.key !== it.key), 3); return {q: join(ASK.which, p.cats[it.key], ' '), opts: shuffle([{t: it.t, ok: true}, ...o.map(x => ({t: x.t, ok: false, why: p.cats[x.key]}))])}; }});
  }
  return out;
}

function makeQuestion(id, level = 0) {
  const ms = makers(id).filter(m => !level || m.level === level);
  let r = Math.random() * ms.reduce((s, m) => s + m.w, 0);
  const m = ms.find(m => (r -= m.w) < 0) || ms[0];
  return {topic: id, level: m.level, ...m.make()};
}

function isRight(q, ans) {
  if (ans == null) return false;
  if (q.open !== undefined) {
    const n = s => String(s).trim().replace(/\s/g, '').replace(',', '.').replace(/^0x/i, '').toLowerCase();
    const a = n(ans), b = n(q.open), num = /^-?\d+(\.\d+)?$/;
    if (a === b) return a !== '';
    // Decimals may be rounded differently; whole numbers and bit strings must match exactly.
    return b.includes('.') && num.test(a) && num.test(b) && Math.abs(a - b) <= 0.011;
  }
  return q.opts.every((o, i) => o.ok === ans.includes(i));
}
