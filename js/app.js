const UI = {
  home: L('Home', 'Главная', 'Domov'), practice: L('Practice', 'Тренировка', 'Tréning'), exam: L('Mock exam', 'Пробный экзамен', 'Skúšobný test'), theory: L('Theory', 'Теория', 'Teória'),
  lead: L("Preparation for the FIIT STU master's entrance exam in Bratislava.", 'Подготовка к вступительному экзамену в магистратуру FIIT STU в Братиславе.', 'Príprava na prijímaciu skúšku na inžinierske štúdium FIIT STU v Bratislave.'),
  about: L('Three parts, 21 topics from the official list. Questions are assembled anew each time, with new numbers, code and options. You can switch the language in the middle of a question.', 'Три части, 21 тема из официального списка. Вопросы каждый раз собираются заново: другие числа, код и варианты. Язык можно переключать прямо во время вопроса.', 'Tri časti, 21 tém z oficiálneho zoznamu. Otázky sa zakaždým skladajú nanovo: iné čísla, kód aj možnosti. Jazyk môžete prepnúť aj uprostred otázky.'),
  facts: L('Exam: 22 June 2027, 9:00, written, on site (Intelligent Software Systems). Application deadline: 31 May 2027. Checked on 23 December 2026.', 'Экзамен: 22 июня 2027, 9:00, письменно и очно (Inteligentné softvérové systémy). Заявка до 31 мая 2027. Проверено 23 декабря 2026.', 'Skúška: 22. júna 2027 o 9.00, písomne a prezenčne (Inteligentné softvérové systémy). Prihláška do 31. mája 2027. Overené 23. decembra 2026.'),
  official: L('Official page', 'Официальная страница', 'Oficiálna stránka'), okruhy: L('Official topics', 'Официальные темы', 'Oficiálne okruhy'),
  unofficial: L('Unofficial study aid. The questions are for practice and are not taken from the real exam.', 'Неофициальный тренажёр. Вопросы тренировочные, не из настоящего экзамена.', 'Neoficiálna pomôcka. Otázky sú tréningové, nepochádzajú zo skutočnej skúšky.'),
  progress: L('Progress by topic', 'Прогресс по темам', 'Pokrok podľa tém'), mistakes: L('Repeat mistakes', 'Повторить ошибки', 'Zopakovať chyby'),
  reset: L('Reset progress', 'Сбросить прогресс', 'Vymazať pokrok'), sure: L('Delete all progress and saved mistakes?', 'Удалить весь прогресс и сохранённые ошибки?', 'Vymazať celý pokrok aj uložené chyby?'),
  topics: L('Topics', 'Темы', 'Témy'), all: L('All', 'Все', 'Všetky'), none: L('None', 'Снять', 'Žiadne'), level: L('Difficulty', 'Сложность', 'Náročnosť'), mix: L('Mixed', 'Любая', 'Zmiešaná'),
  l1: L('Easy', 'Лёгкие', 'Ľahké'), l2: L('Medium', 'Средние', 'Stredné'), l3: L('Hard', 'Сложные', 'Ťažké'), count: L('Questions', 'Количество вопросов', 'Počet otázok'),
  start: L('Start', 'Начать', 'Začať'), cont: L('Continue the unfinished test', 'Продолжить незаконченный тест', 'Pokračovať v nedokončenom teste'), choose: L('Select at least one topic.', 'Выберите хотя бы одну тему.', 'Vyberte aspoň jednu tému.'),
  perPart: L('Questions per part', 'Вопросов в каждой части', 'Otázok v každej časti'), min: L('min', 'мин', 'min'),
  examInfo: L('Answers are shown only at the end. The faculty has not published the real number of questions or the time limit, so these are a training guess.', 'Ответы видны только в конце. Факультет не публиковал реальное число вопросов и время, поэтому здесь примерный формат.', 'Odpovede uvidíte až na konci. Fakulta nezverejnila skutočný počet otázok ani čas, preto je formát len orientačný.'),
  rule: L('Rule: at least 75% in the two best parts means automatic admission to the 2-year programme. Aim for 80% in every part.', 'Правило: от 75% по двум лучшим частям — автоматический приём на 2-летнюю программу. Цельтесь в 80% в каждой части.', 'Pravidlo: aspoň 75 % v dvoch najlepších častiach znamená automatické prijatie na 2-ročné štúdium. Cieľte na 80 % v každej časti.'),
  check: L('Check', 'Проверить', 'Skontrolovať'), next: L('Next', 'Дальше', 'Ďalej'), back: L('Back', 'Назад', 'Späť'), dunno: L("I don't know", 'Не знаю', 'Neviem'), finish: L('Finish', 'Завершить', 'Ukončiť'),
  right: L('Correct', 'Верно', 'Správne'), wrong: L('Incorrect', 'Неверно', 'Nesprávne'), answer: L('Answer', 'Ответ', 'Odpoveď'), yours: L('Your answer', 'Ваш ответ', 'Vaša odpoveď'), type: L('Type the answer', 'Введите ответ', 'Zadajte odpoveď'),
  result: L('Result', 'Результат', 'Výsledok'), pass: L('Both best parts are at 75% or more: this would be automatic admission.', 'Обе лучшие части от 75%: это автоматический приём.', 'Obe najlepšie časti majú aspoň 75 %: automatické prijatie.'),
  mid: L('The two best parts average at least 75%, but one is below 75%. The wording of the rules is ambiguous here, so aim higher.', 'В среднем по двум лучшим частям есть 75%, но одна из них ниже. Правила здесь неоднозначны, так что цельтесь выше.', 'Priemer dvoch najlepších častí je aspoň 75 %, ale jedna je nižšie. Pravidlá sú tu nejednoznačné, cieľte vyššie.'),
  fail: L('Below 75% in the two best parts. Repeat the topics below.', 'Меньше 75% по двум лучшим частям. Повторите темы ниже.', 'Menej ako 75 % v dvoch najlepších častiach. Zopakujte si témy nižšie.'),
  review: L('Review', 'Разбор', 'Rozbor'), read: L('Read the theory', 'Читать теорию', 'Čítať teóriu'), again: L('New test', 'Новый тест', 'Nový test'), testTopic: L('Test this topic', 'Тест по теме', 'Test z témy'),
  abbr: L('Abbreviations', 'Сокращения', 'Skratky'), news: L('New words', 'Новые слова', 'Nové slová'), abbrAll: L('All abbreviations', 'Все сокращения', 'Všetky skratky'),
  key: L('Key facts', 'Главное запомнить', 'Kľúčové fakty'), traps: L('Common mistakes', 'Частые ошибки', 'Časté chyby'), gloss: L('Glossary', 'Словарь терминов', 'Slovník pojmov'), nomist: L('No saved mistakes.', 'Сохранённых ошибок нет.', 'Žiadne uložené chyby.'),
};
const URLS = {
  ing: 'https://www.fiit.stuba.sk/sk/uchadzaci/ako-zacat-studovat/prijimanie-na-studium/prijimacie-konanie-na-inzinierske-studium/prijimacie-konanie-pre-studijny-program-inteligentne-softverove-systemy',
  okruhy: 'https://www.fiit.stuba.sk/sk/uchadzaci/ako-zacat-studovat/prijimanie-na-studium/prijimacie-konanie-na-inzinierske-studium/tematicke-okruhy-prijimacej-skusky-pre-studijne-programy-inzinierskeho-studia',
};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('fiit.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('fiit.' + k, JSON.stringify(v)); } catch {} }, // private mode or full storage: keep working without saving
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
let lang = store.get('lang', 'ru'), S = store.get('session', null), draft = [];
const tr = o => o == null ? '' : typeof o === 'string' ? o : o[lang];
const t = k => tr(UI[k]);
const ids = part => Object.keys(TOPICS).filter(i => !part || i[0] === part);
const saveS = () => store.set('session', S);
const levelName = l => t('l' + l);

const PAGES = {
  '': () => {
    const st = store.get('stats', {}), m = store.get('mistakes', []);
    return `<h1>${t('lead')}</h1><p>${t('about')}</p>
    <div class="row"><a class="btn primary" href="#/practice">${t('practice')}</a><a class="btn" href="#/exam">${t('exam')}</a><a class="btn" href="#/theory">${t('theory')}</a>${m.length ? `<button data-do="mistakes">${t('mistakes')} (${m.length})</button>` : ''}</div>
    ${S && !S.done ? `<p><a href="#/quiz">${t('cont')}</a></p>` : ''}
    <p class="small mute">${t('facts')} <a href="${URLS.ing}">${t('official')}</a> · <a href="${URLS.okruhy}">${t('okruhy')}</a><br>${t('rule')}</p>
    <h2>${t('progress')}</h2>${topicList(i => `<a href="#/theory/${i}">${esc(tr(TOPICS[i].title))}</a><span class="pct">${st[i] ? `${Math.round(100 * st[i].ok / st[i].n)}% · ${st[i].ok}/${st[i].n}` : '—'}</span>`)}
    <div class="row"><button data-do="reset">${t('reset')}</button></div><p class="small mute">${t('unofficial')}</p>`;
  },
  practice: () => `<h1>${t('practice')}</h1><form id="f">
    <fieldset><legend>${t('level')}</legend>${chips('level', [[0, t('mix')], [1, t('l1')], [2, t('l2')], [3, t('l3')]], 0)}</fieldset>
    <fieldset><legend>${t('count')}</legend>${chips('n', [[10, 10], [20, 20], [50, 50], [100, 100], [0, '∞']], 20)}</fieldset>
    <div class="row"><strong>${t('topics')}</strong><button type="button" data-do="all">${t('all')}</button><button type="button" data-do="none">${t('none')}</button><button class="primary">${t('start')}</button></div>
    <p id="err" role="alert"></p>${topicList(i => `<label><input type="checkbox" name="topic" value="${i}" checked> ${esc(tr(TOPICS[i].title))}</label>`)}
    <div class="row"><button class="primary">${t('start')}</button></div></form>`,
  exam: () => `<h1>${t('exam')}</h1><p>${t('rule')}</p><p class="mute">${t('examInfo')}</p><form id="f"><fieldset><legend>${t('perPart')}</legend>${chips('n', [[10, '10 · 45 ' + t('min')], [20, '20 · 90 ' + t('min')], [30, '30 · 135 ' + t('min')]], 20)}</fieldset><button class="primary">${t('start')}</button></form>`,
  theory: id => TOPICS[id] ? theoryPage(id) : id === 'abbr' ? `<p class="mute small"><a href="#/theory">${t('theory')}</a></p><h1>${t('abbrAll')}</h1>${abbrList(ABBR)}` : `<h1>${t('theory')}</h1><p><a href="#/theory/abbr">${t('abbrAll')}</a></p>${topicList(i => `<a href="#/theory/${i}">${esc(tr(TOPICS[i].title))}</a>`)}`,
  quiz: () => !S ? PAGES.practice() : S.done ? resultPage() : quizPage(),
};
const topicList = f => Object.keys(PARTS).map(p => `<h3>${tr(PARTS[p])}</h3><ul class="list">${ids(p).map(i => `<li>${f(i)}</li>`).join('')}</ul>`).join('');
const chips = (name, items, def) => `<div class="chips">${items.map(([v, s]) => `<label><input type="radio" name="${name}" value="${v}" ${v === def ? 'checked' : ''}>${s}</label>`).join('')}</div>`;

const abbrList = a => `<dl>${a.map(x => `<dt>${esc(x.names[0])}${lang === 'ru' && x.names[1] ? ` (${esc(x.names[1])})` : ''} <span class="mute" lang="en">— ${esc(x.full)}</span></dt><dd>${esc(tr(x.def))}</dd>`).join('')}</dl>`;
function theoryPage(id) {
  const T = TOPICS[id], all = ids(), n = all.indexOf(id);
  let h = '', open = '';
  const close = to => { if (open && open !== to) { h += {l: '</ul>', c: '</pre>', tr: '</table></div>'}[open]; open = ''; } };
  const news = newWords(id);
  T.theory.forEach(({k, v}, i) => {
    const g = k === 'th' ? 'tr' : k;
    close(k === 'th' ? '' : g);
    if (k === 'h') h += `<h2>${tr(v)}</h2>${news[i] ? `<details class="news" open><summary>${t('news')}</summary><ul>${news[i].map(w => `<li><strong>${esc(tr(w.name))}</strong>${w.full ? ` <span class="mute" lang="en">${esc(w.full)}</span>` : ''} — ${esc(tr(w.def))}</li>`).join('')}</ul></details>` : ''}`;
    if (k === 'p') h += `<p>${tr(v)}</p>`;
    if (k === 'd') h += `<figure>${DIAGRAMS[v]()}</figure>`;
    if (k === 'r') h += liveBlock(v);
    if (k === 'w') h += widgetBlock(v);
    if ('l c tr'.split(' ').includes(g) && open !== g) { h += {l: '<ul>', c: '<pre>', tr: '<div class="table"><table>'}[g]; open = g; }
    if (k === 'l') h += `<li>${tr(v)}</li>`;
    if (k === 'c') h += esc(v) + '\n';
    if (g === 'tr') h += `<tr>${tr(v).split(' ; ').map(c => k === 'th' ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`;
  });
  close('');
  return `<article class="theory"><p class="mute small"><a href="#/theory">${t('theory')}</a> · ${tr(PARTS[id[0]])}</p><h1>${esc(tr(T.title))}</h1>
  <div class="row"><button class="primary" data-do="topic" data-id="${id}">${t('testTopic')}</button></div>${h}
  ${abbrOf(id).length ? `<h2>${t('abbr')}</h2>${abbrList(abbrOf(id))}` : ''}
  <h2>${t('key')}</h2><ul>${T.yes.map(s => `<li>${esc(tr(s.t))}</li>`).join('')}</ul>
  <h2>${t('traps')}</h2><ul>${T.no.map(s => `<li><s class="mute">${esc(tr(s.t))}</s><br>${esc(tr(s.why))}</li>`).join('')}</ul>
  <h2>${t('gloss')}</h2><dl>${T.terms.map(x => `<dt>${esc(tr(x.term))}${lang !== 'sk' && x.term.sk !== tr(x.term) ? ` <span class="mute" lang="sk">— ${esc(x.term.sk)}</span>` : ''}</dt><dd>${esc(tr(x.def))}</dd>`).join('')}</dl>
  <div class="row"><button class="primary" data-do="topic" data-id="${id}">${t('testTopic')}</button>${all[n + 1] ? `<a class="btn" href="#/theory/${all[n + 1]}">${esc(tr(TOPICS[all[n + 1]].title))} →</a>` : ''}</div></article>`;
}

// ---- quiz ----
const keyOf = q => JSON.stringify([q.q, q.code, q.opts.filter(o => o.ok).map(o => o.t)]);
function fresh(topicId, level, seen) {
  const used = new Set(seen.map(keyOf));
  let q;
  for (let i = 0; i < 40; i++) { q = makeQuestion(topicId, level); if (!used.has(keyOf(q))) break; }
  return q;
}
function begin(s) { S = {i: 0, qs: [], ans: [], shown: [], ...s}; draft = []; saveS(); location.hash === '#/quiz' ? render() : location.hash = '#/quiz'; }
function startPractice(topics, level, n) { begin({mode: 'practice', topics, level, n, bag: []}); }
function startExam(n) {
  const qs = [];
  for (const p in PARTS) { const list = shuffle(ids(p)); for (let i = 0; i < n; i++) qs.push(fresh(list[i % list.length], 0, qs)); }
  begin({mode: 'exam', n: qs.length, qs, end: Date.now() + n * 4.5 * 60000});
}
function current() {
  if (!S.qs[S.i]) {
    if (!S.bag.length) S.bag = shuffle(S.topics); // every topic comes up once before any repeats
    S.qs[S.i] = fresh(S.bag.pop(), S.level, S.qs.slice(-60)); saveS();
  }
  return S.qs[S.i];
}
const clock = () => { const s = Math.max(0, Math.round((S.end - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

function options(q, ans, shown) {
  return q.opts.map((o, i) => { const on = ans?.includes(i), c = shown ? (o.ok ? 'ok' : on ? 'bad' : '') : '';
    return `<button class="opt ${c}" data-opt="${i}" aria-pressed="${!!on}" ${shown ? 'disabled' : ''}><span class="k">${shown ? (o.ok ? '✓' : on ? '✗' : '·') : i + 1}</span><span>${esc(tr(o.t))}${shown && o.why ? `<span class="why">${esc(tr(o.why))}</span>` : ''}</span></button>`; }).join('');
}
function body(q, ans, shown) {
  const open = q.open !== undefined;
  return `<div class="q">${esc(tr(q.q))}</div>${q.code ? `<pre>${esc(tr(q.code))}</pre>` : ''}
  ${open ? (shown ? `<p>${t('yours')}: ${esc(ans || '—')}<br>${t('answer')}: <strong>${esc(q.open)}</strong></p>` : `<input type="text" id="open" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('type')}" placeholder="${t('type')}" value="${esc(typeof ans === 'string' ? ans : '')}">`) : options(q, ans, shown)}
  ${shown && q.expl ? `<div class="expl">${esc(tr(q.expl))}</div>` : ''}`;
}
function quizPage() {
  const q = current(), exam = S.mode === 'exam', shown = S.shown[S.i], last = S.n && S.i === S.n - 1, ok = shown && isRight(q, S.ans[S.i]);
  return `<div class="meta"><span>${S.i + 1}${S.n ? ' / ' + S.n : ''} · ${esc(tr(TOPICS[q.topic].title))} · ${levelName(q.level)}</span>${exam ? `<span id="clock">${clock()}</span>` : ''}</div>
  ${S.n ? `<div class="bar2"><i style="width:${100 * S.i / S.n}%"></i></div>` : ''}${body(q, shown ? S.ans[S.i] : draft, shown)}
  <p aria-live="polite">${shown ? `<strong>${ok ? t('right') : t('wrong')}.</strong> <a href="#/theory/${q.topic}" class="small mute">${t('read')}</a>` : ''}</p>
  <div class="row">${exam ? `<button data-do="back" ${S.i ? '' : 'disabled'}>${t('back')}</button>${last ? '' : `<button class="primary" data-do="next">${t('next')}</button>`}`
    : shown ? (last ? '' : `<button class="primary" data-do="next">${t('next')}</button>`) : `<button class="primary" data-do="check">${t('check')}</button><button data-do="dunno">${t('dunno')}</button>`}
    <button data-do="finish" class="${last && (exam || shown) ? 'primary' : ''}">${t('finish')}</button></div>`;
}
function readDraft() { const el = $('#open'); if (el) draft = el.value; return draft.length ? draft : null; }
function loadDraft() { draft = S.ans[S.i] ?? []; }
function record(q, ans) {
  const st = store.get('stats', {}), x = st[q.topic] ||= {n: 0, ok: 0}, ok = isRight(q, ans);
  x.n++; if (ok) x.ok++;
  store.set('stats', st);
  const m = store.get('mistakes', []).filter(o => !same(o, q));
  if (!ok) m.push(q);
  store.set('mistakes', m.slice(-200)); // shortcut: keeps the latest 200 mistakes, use IndexedDB if more are needed
}
function check(skip) {
  const a = skip ? null : readDraft();
  if (!skip && a == null) return;
  S.ans[S.i] = a; S.shown[S.i] = true; record(current(), a); saveS(); render(true); ($('[data-do=next]') || $('[data-do=finish]')).focus({preventScroll: true}); // stay in place so the explanation is visible
}
function move(d) { if (S.mode === 'exam') S.ans[S.i] = readDraft(); S.i += d; loadDraft(); saveS(); render(); }
function finish() {
  if (S.mode === 'exam') { S.ans[S.i] = readDraft(); S.qs.forEach((q, i) => record(q, S.ans[i] ?? null)); S.shown = S.qs.map(() => true); }
  S.done = true; saveS(); render();
}
function resultPage() {
  const done = S.qs.map((q, i) => ({q, a: S.ans[i], ok: isRight(q, S.ans[i])})).filter((_, i) => S.shown[i]);
  const pct = a => a.length ? Math.round(100 * a.filter(x => x.ok).length / a.length) : 0, bad = done.filter(x => !x.ok);
  let verdict = '';
  if (S.mode === 'exam') {
    const raw = Object.keys(PARTS).map(p => { const a = done.filter(x => x.q.topic[0] === p); return 100 * a.filter(x => x.ok).length / a.length; });
    const [x, y] = [...raw].sort((a, b) => b - a);
    verdict = `<ul class="list">${Object.values(PARTS).map((p, i) => `<li><span>${tr(p)}</span><strong>${Math.round(raw[i])}%</strong></li>`).join('')}</ul><p style="margin-top:16px">${y >= 75 ? t('pass') : x + y >= 150 ? t('mid') : t('fail')}</p>`;
  }
  const weak = [...new Set(bad.map(x => x.q.topic))];
  return `<h1>${t('result')}: ${pct(done)}%</h1><p>${done.length - bad.length} / ${done.length}</p>${verdict}
  <div class="row"><a class="btn primary" href="#/${S.mode === 'exam' ? 'exam' : 'practice'}">${t('again')}</a></div>
  ${weak.length ? `<h3>${t('read')}</h3><ul>${weak.map(i => `<li><a href="#/theory/${i}">${esc(tr(TOPICS[i].title))}</a></li>`).join('')}</ul><h2>${t('review')}</h2>${bad.map(x => `<section style="margin-bottom:36px">${body(x.q, x.a, true)}</section>`).join('')}` : ''}`;
}

const ACTIONS = {
  mistakes: () => { const m = shuffle(store.get('mistakes', [])).slice(0, 50); m.length && begin({mode: 'mistakes', qs: m, n: m.length}); },
  reset: () => { if (confirm(t('sure'))) { store.set('stats', {}); store.set('mistakes', []); render(); } },
  all: () => $$('[name=topic]').forEach(x => x.checked = true), none: () => $$('[name=topic]').forEach(x => x.checked = false),
  topic: el => startPractice([el.dataset.id], 0, 20),
  check: () => check(), dunno: () => check(true), next: () => move(1), back: () => move(-1), finish,
  run: el => runBlock(el.closest('[data-live]')),
  restore: el => { const b = el.closest('[data-live]'), n = b.dataset.live; delete edited[n]; b.querySelector('textarea').value = EXAMPLES[n][3].trim(); b.querySelector('.out').innerHTML = ''; },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.lang) { if ($('#open')) readDraft(); lang = b.dataset.lang; store.set('lang', lang); const form = $('#f') && [...new FormData($('#f'))]; render(true); if (form) $$('#f input').forEach(x => x.checked = form.some(([k, v]) => k === x.name && v === x.value)); }
  else if (b.dataset.opt) { const i = +b.dataset.opt; draft = S.qs[S.i].multi ? (draft.includes(i) ? draft.filter(x => x !== i) : [...draft, i]) : [i]; if (S.mode === 'exam') { S.ans[S.i] = draft; saveS(); } render(true); $(`[data-opt="${i}"]`)?.focus(); }
  else if (b.dataset.do) ACTIONS[b.dataset.do](b);
});
document.addEventListener('input', e => {
  if (e.target.dataset.key) widgetInput(e.target);
  const box = e.target.closest('[data-live]'); if (box) edited[box.dataset.live] = e.target.value;
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(e.target), n = +f.get('n');
  if (location.hash === '#/exam') return startExam(n);
  const topics = f.getAll('topic'); topics.length ? startPractice(topics, +f.get('level'), n) : $('#err').textContent = t('choose');
});
document.addEventListener('keydown', e => {
  if (location.hash !== '#/quiz' || !S || S.done || e.ctrlKey || e.metaKey || e.altKey) return;
  const inInput = e.target.id === 'open';
  if (!inInput && /^[1-9]$/.test(e.key)) $(`[data-opt="${e.key - 1}"]:not(:disabled)`)?.click();
  if (e.key === 'Enter' && !e.target.closest('a,[data-do],[data-lang]')) { e.preventDefault(); ($('[data-do=check]') || $('[data-do=next]') || $('[data-do=finish]')).click(); }
});
setInterval(() => { if (S?.mode === 'exam' && !S.done) { if (Date.now() >= S.end) finish(); else if ($('#clock')) $('#clock').textContent = clock(); } }, 1000);

function render(stay) {
  const [page, arg] = location.hash.replace(/^#\/?/, '').split('/');
  document.documentElement.lang = lang;
  $('#nav').innerHTML = ['practice', 'exam', 'theory'].map(p => `<a href="#/${p}" ${p === page ? 'aria-current="page"' : ''}>${t(p)}</a>`).join('');
  $('#langs').innerHTML = [['ru', 'RU'], ['en', 'EN'], ['sk', 'SK']].map(([l, s]) => `<button data-lang="${l}" aria-pressed="${l === lang}">${s}</button>`).join('');
  $('#main').innerHTML = (PAGES[page] || PAGES[''])(arg);
  if (stay !== true) { scrollTo(0, 0); $('#main').focus({preventScroll: true}); $('#open')?.focus(); }
}
addEventListener('hashchange', () => { if (location.hash === '#/quiz' && S && !S.done) loadDraft(); render(); });
if (S && !S.done) loadDraft();
render();
