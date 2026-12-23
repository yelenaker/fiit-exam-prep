// Interactive theory: EXAMPLES are editable programs, WIDGETS are small calculators that redraw on every input.
// Example: [language, title, what to try, code]. Code must not contain backticks.
const EXAMPLES = {
  machine: ['py', L('A tiny von Neumann computer', 'Маленький компьютер фон Неймана', 'Malý von Neumannov počítač'),
    L('Change the data in cells 5 and 6, or add one more ADD instruction before STORE.', 'Поменяйте данные в ячейках 5 и 6 или добавьте ещё одну команду ADD перед STORE.', 'Zmeňte údaje v bunkách 5 a 6 alebo pridajte ďalšiu inštrukciu ADD pred STORE.'), String.raw`
# program and data share one memory
memory = ['LOAD 5', 'ADD 6', 'STORE 7', 'HALT 0', 0, 20, 22, 0]
pc = acc = 0

while True:
    op, addr = memory[pc].split()      # fetch + decode
    addr = int(addr)
    pc += 1
    if op == 'LOAD':  acc = memory[addr]    # execute
    if op == 'ADD':   acc += memory[addr]
    if op == 'STORE': memory[addr] = acc
    print(f'{op:5} {addr}   ACC = {acc}   PC = {pc}')
    if op == 'HALT': break

print('memory[7] =', memory[7])`],
  numbers: ['py', L('Surprises of computer arithmetic', 'Сюрпризы компьютерной арифметики', 'Prekvapenia počítačovej aritmetiky'),
    L('Try 127 + 1, 64 + 64 and 0.5 + 0.25. Which results are exact?', 'Попробуйте 127 + 1, 64 + 64 и 0.5 + 0.25. Какие результаты точные?', 'Skúste 127 + 1, 64 + 64 a 0.5 + 0.25. Ktoré výsledky sú presné?'), String.raw`
from ctypes import c_int8, c_uint8
from math import isclose

print('0.1 + 0.2 =', 0.1 + 0.2)
print('equal to 0.3?', 0.1 + 0.2 == 0.3)
print('with tolerance?', isclose(0.1 + 0.2, 0.3))

x = 100 + 50            # keep only 8 bits:
print('signed:', c_int8(x).value, ' unsigned:', c_uint8(x).value)

n = 0x12345678
print('little-endian:', n.to_bytes(4, 'little').hex(' '))
print('big-endian:   ', n.to_bytes(4, 'big').hex(' '))`],
  predictor: ['py', L('Two-bit branch predictor', 'Двухбитный предсказатель переходов', 'Dvojbitový prediktor skokov'),
    L('T = jump taken, N = not taken. Try TNTNTNTN: the predictor does badly.', 'T — переход выполнен, N — нет. Попробуйте TNTNTNTN: предсказатель справляется плохо.', 'T = skok sa vykonal, N = nevykonal. Skúste TNTNTNTN: prediktor zlyháva.'), String.raw`
branches = 'TTTTNTTTTNTTTTN'   # a loop with 5 passes, run 3 times
state, hits = 3, 0             # 0, 1 predict N;  2, 3 predict T

for real in branches:
    guess = 'T' if state >= 2 else 'N'
    ok = guess == real
    hits += ok
    print(f'state {state}  guess {guess}  real {real}', '' if ok else ' <- pipeline flush')
    state = min(3, state + 1) if real == 'T' else max(0, state - 1)

print('correct:', hits, 'of', len(branches))`],
  ioload: ['py', L('How busy is the CPU: interrupts or DMA', 'Насколько занят процессор: прерывания или DMA', 'Ako veľmi je zaťažený procesor: prerušenia alebo DMA'),
    L('Raise the speed to 8e6 bytes per second. Which method stops coping?', 'Поднимите скорость до 8e6 байт в секунду. Какой способ перестаёт справляться?', 'Zvýšte rýchlosť na 8e6 bajtov za sekundu. Ktorý spôsob prestane stačiť?'), String.raw`
cpu = 1e9          # cycles per second
speed = 1e6        # device, bytes per second
isr = 500          # cycles for one interrupt
word, block, setup = 4, 4096, 1000

by_interrupt = speed / word * isr / cpu
by_dma = speed / block * (setup + isr) / cpu

print(f'interrupt per word: {by_interrupt:.2%} of CPU time')
print(f'DMA per block:      {by_dma:.3%} of CPU time')
print('polling:            100% while waiting')`],
  nested: ['py', L('Nested interrupts by priority', 'Вложенные прерывания по приоритету', 'Vnorené prerušenia podľa priority'),
    L('Give the disk priority 5: now nothing can interrupt it.', 'Дайте диску приоритет 5: теперь его никто не прервёт.', 'Dajte disku prioritu 5: teraz ho nič nepreruší.'), String.raw`
#       start  name        priority  length
irq = [[1,     'disk',     1,        4],
       [2,     'timer',    3,        2],
       [3,     'keyboard', 2,        2]]
waiting = []

for t in range(11):
    waiting += [x for x in irq if x[0] == t]
    waiting.sort(key=lambda x: -x[2])       # the most important first
    print('t =', t, ' ISR ' + waiting[0][1] if waiting else ' program')
    if waiting:
        waiting[0][3] -= 1
        if waiting[0][3] == 0:
            waiting.pop(0)                  # return from interrupt`],
  race: ['py', L('Race condition: lost updates', 'Состояние гонки: потерянные обновления', 'Súbeh: stratené aktualizácie'),
    L('Two workers add 100 each. Move the first yield above copy = counter: the answer becomes 200.', 'Два потока прибавляют по 100. Перенесите первый yield выше строки copy = counter, и ответ станет 200.', 'Dve vlákna pripočítajú po 100. Presuňte prvý yield nad copy = counter a výsledok bude 200.'), String.raw`
counter = 0

def worker():
    global counter
    for _ in range(100):
        copy = counter        # read
        yield                 # the other worker gets its turn here
        counter = copy + 1    # write an old value + 1
    yield

a, b = worker(), worker()
for _ in zip(a, b):           # run them in turns
    pass
print('expected 200, got', counter)`],
  search: ['py', L('Linear and binary search: count the steps', 'Линейный и двоичный поиск: считаем шаги', 'Lineárne a binárne vyhľadávanie: počítame kroky'),
    L('Make n ten times larger. How does each number of steps change?', 'Увеличьте n в десять раз. Как изменится число шагов у каждого поиска?', 'Zväčšite n desaťkrát. Ako sa zmení počet krokov?'), String.raw`
n = 1000
a = list(range(0, 2 * n, 2))     # sorted
wanted = a[-1]

linear = 0
for x in a:
    linear += 1
    if x == wanted: break

binary, lo, hi = 0, 0, n - 1
while lo <= hi:
    binary += 1
    mid = (lo + hi) // 2
    if a[mid] == wanted: break
    if a[mid] < wanted: lo = mid + 1
    else:               hi = mid - 1

print('n =', n, ' linear:', linear, ' binary:', binary)`],
  brackets: ['py', L('A stack at work: checking brackets', 'Стек в деле: проверка скобок', 'Zásobník v praxi: kontrola zátvoriek'),
    L('Add your own strings to the list.', 'Добавьте в список свои строки.', 'Pridajte do zoznamu vlastné reťazce.'), String.raw`
def balanced(text):
    stack, pair = [], {')': '(', ']': '[', '}': '{'}
    for c in text:
        if c in '([{':
            stack.append(c)
        elif c in pair:
            if not stack or stack.pop() != pair[c]:
                return False
    return not stack          # nothing may stay open

for s in ['(a + b) * [c]', '(]', '((x)', '{[()]}']:
    print(f'{s:15}', balanced(s))`],
  twostacks: ['py', L('One ADT, another implementation: a queue from two stacks', 'Один АТД, другая реализация: очередь из двух стеков', 'Jeden ADT, iná implementácia: front z dvoch zásobníkov'),
    L('Add q.add(4) between the two removals. Is the order still first in, first out?', 'Добавьте q.add(4) между двумя извлечениями. Порядок остался FIFO?', 'Pridajte q.add(4) medzi dve odobratia. Ostalo poradie FIFO?'), String.raw`
class Queue:
    def __init__(self):
        self._in, self._out = [], []      # hidden representation

    def add(self, x):
        self._in.append(x)

    def remove(self):
        if not self._out:
            while self._in:
                self._out.append(self._in.pop())
        if not self._out:
            raise IndexError('queue is empty')
        return self._out.pop()

q = Queue()
q.add(1); q.add(2); q.add(3)
print(q.remove())
print(q.remove())
print(q.remove())`],
  hash: ['py', L('Hash table with chaining', 'Хеш-таблица с цепочками', 'Hašovacia tabuľka so zreťazením'),
    L('Change m to 3 or 11 and watch the chains grow or shrink.', 'Поменяйте m на 3 или 11 и посмотрите, как меняются цепочки.', 'Zmeňte m na 3 alebo 11 a sledujte dĺžku reťazcov.'), String.raw`
m = 5
names = ['Eva', 'Tom', 'Mia', 'Leo', 'Zoe', 'Max', 'Ema']
table = [[] for _ in range(m)]

def h(key):
    return sum(map(ord, key)) % m

for name in names:
    table[h(name)].append(name)

for i, chain in enumerate(table):
    print(i, '->', ' -> '.join(chain) or '(empty)')
print('load factor =', len(names) / m)
print('longest search =', max(map(len, table)))`],
  graph: ['py', L('BFS and DFS on the same graph', 'BFS и DFS на одном графе', 'BFS a DFS na tom istom grafe'),
    L('The only difference is where the next vertex is taken from. Add an edge and run again.', 'Разница только в том, откуда берётся следующая вершина. Добавьте ребро и запустите снова.', 'Rozdiel je iba v tom, odkiaľ sa berie ďalší vrchol. Pridajte hranu a spustite znova.'), String.raw`
graph = {'A': 'BC', 'B': 'AD', 'C': 'ADE', 'D': 'BCF', 'E': 'CF', 'F': 'DE'}

def walk(start, use_stack):
    waiting, seen = [start], []
    while waiting:
        v = waiting.pop() if use_stack else waiting.pop(0)
        if v in seen:
            continue
        seen.append(v)
        new = [w for w in graph[v] if w not in seen]
        waiting += reversed(new) if use_stack else new
    return ' '.join(seen)

print('BFS (queue):', walk('A', False))
print('DFS (stack):', walk('A', True))`],
  sqljoin: ['sql', L('INNER JOIN and LEFT JOIN', 'INNER JOIN и LEFT JOIN', 'INNER JOIN a LEFT JOIN'),
    L('Change LEFT to FULL: the group nobody attends appears too.', 'Замените LEFT на FULL: появится и группа, в которой никто не учится.', 'Zmeňte LEFT na FULL: objaví sa aj skupina bez študentov.'), String.raw`
CREATE TABLE groups (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE students (name TEXT, group_id INTEGER);
INSERT INTO groups VALUES (1, 'IT-1'), (2, 'IT-2'), (3, 'IT-3');
INSERT INTO students VALUES ('Eva', 1), ('Tom', 1), ('Mia', 2), ('Leo', NULL);

SELECT s.name, g.title
FROM students s JOIN groups g ON g.id = s.group_id;

SELECT s.name, g.title
FROM students s LEFT JOIN groups g ON g.id = s.group_id;`],
  sqlgroup: ['sql', L('WHERE, GROUP BY and HAVING', 'WHERE, GROUP BY и HAVING', 'WHERE, GROUP BY a HAVING'),
    L('Move the condition AVG(score) > 70 to WHERE and read the error.', 'Перенесите условие AVG(score) > 70 в WHERE и прочитайте ошибку.', 'Presuňte podmienku AVG(score) > 70 do WHERE a prečítajte si chybu.'), String.raw`
CREATE TABLE results (name TEXT, grp TEXT, score INTEGER);
INSERT INTO results VALUES
  ('Eva','A',90), ('Tom','A',70), ('Mia','B',60),
  ('Leo','B',50), ('Zoe','C',95), ('Max','C',NULL);

SELECT grp, COUNT(*) AS rows_all, COUNT(score) AS with_score, AVG(score) AS average
FROM results
GROUP BY grp;

SELECT grp, AVG(score) AS average
FROM results
WHERE score IS NOT NULL       -- before grouping
GROUP BY grp
HAVING AVG(score) > 70        -- after grouping
ORDER BY average DESC;`],
  sqlabove: ['sql', L('Above the group average: two solutions', 'Выше среднего по группе: два решения', 'Nad priemerom skupiny: dve riešenia'),
    L('Both queries give the same names. Change the scores and check again.', 'Оба запроса дают одинаковые имена. Поменяйте оценки и проверьте снова.', 'Oba dopyty vrátia rovnaké mená. Zmeňte body a skontrolujte znova.'), String.raw`
CREATE TABLE students (name TEXT, grp TEXT, score INTEGER);
INSERT INTO students VALUES
  ('Eva','A',90), ('Tom','A',70), ('Ema','A',86), ('Mia','B',60), ('Leo','B',50);

-- correlated subquery
SELECT s.name FROM students s
WHERE s.score > (SELECT AVG(x.score) FROM students x WHERE x.grp = s.grp)
ORDER BY s.name;

-- window function
SELECT name, score, average FROM (
  SELECT name, score, AVG(score) OVER (PARTITION BY grp) AS average FROM students
) WHERE score > average
ORDER BY name;`],
  sqlnull: ['sql', L('NULL is not a value', 'NULL — это не значение', 'NULL nie je hodnota'),
    L('Remove NULL from the table blocked: NOT IN starts to work.', 'Уберите NULL из таблицы blocked: NOT IN начнёт работать.', 'Odstráňte NULL z tabuľky blocked: NOT IN začne fungovať.'), String.raw`
CREATE TABLE users (id INTEGER, name TEXT);
CREATE TABLE blocked (user_id INTEGER);
INSERT INTO users VALUES (1, 'Eva'), (2, 'Tom'), (3, 'Mia');
INSERT INTO blocked VALUES (2), (NULL);

SELECT COUNT(*) AS not_in FROM users
WHERE id NOT IN (SELECT user_id FROM blocked);

SELECT COUNT(*) AS not_exists FROM users u
WHERE NOT EXISTS (SELECT 1 FROM blocked b WHERE b.user_id = u.id);`],
  sqltx: ['sql', L('All or nothing: ROLLBACK', 'Всё или ничего: ROLLBACK', 'Všetko alebo nič: ROLLBACK'),
    L('Replace ROLLBACK with COMMIT and compare the last table.', 'Замените ROLLBACK на COMMIT и сравните последнюю таблицу.', 'Nahraďte ROLLBACK príkazom COMMIT a porovnajte poslednú tabuľku.'), String.raw`
CREATE TABLE accounts (owner TEXT, money INTEGER CHECK (money >= 0));
INSERT INTO accounts VALUES ('Eva', 100), ('Tom', 50);

BEGIN;
UPDATE accounts SET money = money - 70 WHERE owner = 'Eva';
UPDATE accounts SET money = money + 70 WHERE owner = 'Tom';
SELECT 'inside' AS moment, * FROM accounts;
ROLLBACK;

SELECT 'after' AS moment, * FROM accounts;`],
  documents: ['py', L('Documents instead of tables', 'Документы вместо таблиц', 'Dokumenty namiesto tabuliek'),
    L('Add a field to only one document. No ALTER TABLE is needed.', 'Добавьте поле только в один документ. ALTER TABLE не нужен.', 'Pridajte pole iba do jedného dokumentu. ALTER TABLE netreba.'), String.raw`
orders = [
    {'_id': 1, 'customer': {'name': 'Eva', 'city': 'Bratislava'},
     'items': [{'p': 'pen', 'qty': 3}, {'p': 'book', 'qty': 1}]},
    {'_id': 2, 'customer': {'name': 'Tom', 'city': 'Kosice'},
     'items': [{'p': 'pen', 'qty': 10}], 'gift': True},
]
# like db.orders.find({"customer.city": "Bratislava"})
for o in orders:
    if o['customer']['city'] == 'Bratislava':
        print(o)

# how many pens? every document must be opened
print('pens sold:', sum(i['qty'] for o in orders for i in o['items'] if i['p'] == 'pen'))
print('gifts:', [o['_id'] for o in orders if o.get('gift')])`],
  shapes: ['py', L('Polymorphism: one call, different behaviour', 'Полиморфизм: один вызов, разное поведение', 'Polymorfizmus: jedno volanie, rôzne správanie'),
    L('Add class Triangle. The loop at the bottom does not change: that is open/closed.', 'Добавьте класс Triangle. Цикл внизу менять не нужно: это принцип open/closed.', 'Pridajte triedu Triangle. Cyklus dole sa nemení: to je princíp open/closed.'), String.raw`
from abc import ABC, abstractmethod
from math import pi

class Shape(ABC):
    @abstractmethod
    def area(self): ...

    def describe(self):
        return f'{type(self).__name__}: {self.area():.1f}'

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, a, b): self.a, self.b = a, b
    def area(self): return self.a * self.b

for s in [Circle(1), Rectangle(2, 3)]:
    print(s.describe())        # the real object decides`],
  account: ['py', L('Encapsulation: the object protects its state', 'Инкапсуляция: объект защищает своё состояние', 'Zapuzdrenie: objekt chráni svoj stav'),
    L('Add the line account.balance = 1000 at the end and read the error.', 'Добавьте в конец строку account.balance = 1000 и прочитайте ошибку.', 'Pridajte na koniec riadok account.balance = 1000 a prečítajte si chybu.'), String.raw`
class Account:
    def __init__(self):
        self.__balance = 0             # hidden

    @property
    def balance(self):                 # may be read, not written
        return self.__balance

    def deposit(self, x):
        if x <= 0: raise ValueError('amount must be positive')
        self.__balance += x

    def withdraw(self, x):
        if x > self.__balance: raise ValueError('not enough money')
        self.__balance -= x

account = Account()
account.deposit(100)
try:
    account.withdraw(500)
except ValueError as e:
    print('refused:', e)
print('balance:', account.balance)`],
  params: ['py', L('What a procedure can change', 'Что процедура может изменить', 'Čo môže procedúra zmeniť'),
    L('Add the line items = [] as the first line of change. Does the original disappear?', 'Добавьте в change первой строкой items = []. Исчезнет ли оригинал?', 'Pridajte do change ako prvý riadok items = []. Zmizne originál?'), String.raw`
def change(number, items):
    number = 99          # changes only the local name
    items.append(99)     # changes the object both names refer to

n = 1
a = [1]
change(n, a)
print('n =', n)
print('a =', a)`],
  fib: ['py', L('Recursion, memoisation, loop', 'Рекурсия, мемоизация, цикл', 'Rekurzia, memoizácia, cyklus'),
    L('Try n = 25: the naive version already makes 242,785 calls.', 'Попробуйте n = 25: наивная рекурсия сделает уже 242 785 вызовов.', 'Skúste n = 25: naivná rekurzia urobí už 242 785 volaní.'), String.raw`
n = 20
calls = 0

def naive(n):
    global calls
    calls += 1
    return n if n < 2 else naive(n - 1) + naive(n - 2)

print('naive:', naive(n), ' calls:', calls)

calls, memo = 0, {}
def smart(n):
    global calls
    calls += 1
    if n not in memo:
        memo[n] = n if n < 2 else smart(n - 1) + smart(n - 2)
    return memo[n]

print('memo: ', smart(n), ' calls:', calls)

a, b = 0, 1
for _ in range(n):
    a, b = b, a + b
print('loop: ', a, ' steps:', n)`],
  states: ['py', L('A state diagram as a program', 'Диаграмма состояний в виде программы', 'Stavový diagram ako program'),
    L('Put cancel after ship: the diagram has no such arrow, so it is refused.', 'Поставьте cancel после ship: такой стрелки на диаграмме нет, поэтому будет отказ.', 'Dajte cancel za ship: taká šípka v diagrame nie je, preto sa odmietne.'), String.raw`
arrows = {
    'New':     {'pay': 'Paid', 'cancel': 'Cancelled'},
    'Paid':    {'ship': 'Shipped', 'cancel': 'Cancelled'},
    'Shipped': {'deliver': 'Done'},
}
state = 'New'
for event in ['pay', 'ship', 'deliver']:
    new = arrows.get(state, {}).get(event)
    print(f'{state:8} --{event}-->', new or 'NOT ALLOWED')
    state = new or state

print('final state:', state)`],
  login: ['py', L('The use case Log in, step by step', 'Use case «Войти» по шагам', 'Use case „Prihlásiť sa“ krok za krokom'),
    L('Change the attempts: one wrong and then correct gives branch 4a, three wrong give 4b.', 'Поменяйте попытки: одна неверная и потом верная — ветка 4a, три неверные — 4b.', 'Zmeňte pokusy: jeden zlý a potom správny dá vetvu 4a, tri zlé dajú 4b.'), String.raw`
attempts = ['1234', 'secret']
password = 'secret'
wrong = 0

for typed in attempts:
    print('3. user enters the password')
    print('4. system checks the data')
    if typed == password:
        print('5. system opens the home page')
        break
    wrong += 1
    if wrong == 3:
        print('4b. account is locked, the use case ends')
        break
    print('4a. error message, back to step 2')`],
  observer: ['py', L('Observer', 'Observer (наблюдатель)', 'Observer (pozorovateľ)'),
    L('Remove the line with unsubscribe: the e-mail arrives twice.', 'Удалите строку с unsubscribe: письмо придёт дважды.', 'Odstráňte riadok s unsubscribe: e-mail príde dvakrát.'), String.raw`
class Subject:
    def __init__(self):
        self._observers = []
    def subscribe(self, f):   self._observers.append(f)
    def unsubscribe(self, f): self._observers.remove(f)
    def notify(self, data):
        for f in list(self._observers):
            f(data)

def screen(t): print(f'screen: {t} C')
def email(t):  print('e-mail: temperature is', t)

sensor = Subject()
sensor.subscribe(screen)
sensor.subscribe(email)
sensor.notify(21)
sensor.unsubscribe(email)
sensor.notify(25)`],
  strategy: ['py', L('Strategy and Decorator', 'Strategy и Decorator', 'Strategy a Decorator'),
    L('Add a strategy "student" with a 50% discount. The function total stays the same.', 'Добавьте стратегию student со скидкой 50%. Функция total не меняется.', 'Pridajte stratégiu student so zľavou 50 %. Funkcia total sa nemení.'), String.raw`
# Strategy: interchangeable algorithms with the same interface
def regular(price): return price
def sale(price):    return price * 0.8

def total(prices, strategy):
    return sum(strategy(p) for p in prices)

for s in [regular, sale]:
    print(s.__name__, total([10, 20], s))

# Decorator: adds behaviour without changing the original
def logged(f):
    def wrapper(x):
        y = f(x)
        print('  price', x, '->', y)
        return y
    return wrapper

print('with log', total([10, 20], logged(sale)))`],
  unittest: ['py', L('Boundary values find the bug', 'Граничные значения находят ошибку', 'Hraničné hodnoty nájdu chybu'),
    L('One test fails. Fix the function so that all of them pass.', 'Один тест падает. Исправьте функцию, чтобы прошли все.', 'Jeden test zlyhá. Opravte funkciu tak, aby prešli všetky.'), String.raw`
# requirement: 75 % or more means admission, valid input is 0..100
def admitted(p):
    if p < 0 or p > 100: raise ValueError('out of range')
    return p > 75

tests = [(0, False), (74, False), (75, True), (76, True), (100, True), (-1, 'error'), (101, 'error')]

for value, expected in tests:
    try:
        got = admitted(value)
    except ValueError:
        got = 'error'
    print('ok  ' if got == expected else 'FAIL', value, 'expected', expected, 'got', got)`],
};

// ---------- running code ----------
// Code runs in a worker, so an endless loop cannot freeze the page. Python is Pyodide, SQL is SQLite (sql.js);
// both come from a CDN on the first run, so running code needs the internet.
const WORKER = String.raw`
const load = {
  async py() {
    const url = 'https://cdn.jsdelivr.net/pyodide/v0.28.3/full/';
    importScripts(url + 'pyodide.js');
    const py = await loadPyodide({indexURL: url});
    return async (code, out) => {
      py.setStdout({batched: s => { if (out.length < 500) out.push(s); }});
      const globals = py.toPy({__name__: '__main__'});
      try { await py.runPythonAsync(code, {globals}); }
      catch (e) { const m = String(e.message), i = m.lastIndexOf('File "<exec>"'); throw i < 0 ? m : m.slice(i).replace('File "<exec>", ', ''); }
      finally { py.runPython('print()'); if (out.at(-1) === '') out.pop(); globals.destroy(); } // the empty print sends an unfinished last line
    };
  },
  async sql() {
    const url = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/';
    importScripts(url + 'sql-wasm.js');
    const SQL = await initSqlJs({locateFile: f => url + f});
    return (code, out) => {
      const db = new SQL.Database();
      try {
        for (const st of db.iterateStatements(code)) {
          const rows = [], head = st.getColumnNames();
          while (st.step()) if (rows.length < 200) rows.push(st.get());
          if (head.length) out.push({head, rows});
        }
      } finally { db.close(); }
    };
  },
};
let run;
onmessage = async ({data: {kind, code}}) => {
  const out = [];
  let error;
  try {
    run ??= await load[kind]();
    postMessage({ready: true});
    await run(code, out);
  } catch (e) { error = String(e?.message ?? e); }
  postMessage({out, error});
};`;
const workers = {}; // one per language, kept because Python starts slowly
function runCode(kind, code) {
  return new Promise(done => {
    const w = workers[kind] ??= new Worker(URL.createObjectURL(new Blob([WORKER], {type: 'text/javascript'})));
    const kill = () => { w.terminate(); delete workers[kind]; };
    let timer = setTimeout(() => { kill(); done({out: [], offline: true}); }, 90000);
    w.onmessage = ({data}) => {
      clearTimeout(timer);
      if (data.ready) timer = setTimeout(() => { kill(); done({out: [], stopped: true}); }, 10000);
      else done(data);
    };
    w.onerror = e => { clearTimeout(timer); kill(); done({out: [], error: e.message || 'Error'}); };
    w.postMessage({kind, code});
  });
}
const sqlTable = ({head, rows}) => `<div class="table"><table><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v === null ? '<span class="mute">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

const LT = {
  run: L('Run', 'Запустить', 'Spustiť'), reset: L('Reset', 'Сбросить', 'Obnoviť'), code: L('Code', 'Код', 'Kód'), running: L('Running… The first start takes a few seconds.', 'Выполняется… Первый запуск занимает несколько секунд.', 'Vykonáva sa… Prvé spustenie trvá niekoľko sekúnd.'),
  empty: L('No output.', 'Программа ничего не вывела.', 'Program nič nevypísal.'),
  stopped: L('Stopped after 10 seconds. Look for an endless loop.', 'Остановлено через 10 секунд. Проверьте, нет ли бесконечного цикла.', 'Zastavené po 10 sekundách. Skontrolujte, či tam nie je nekonečný cyklus.'),
  offline: L('Could not load the language. Check the internet connection and try again.', 'Не удалось загрузить язык. Проверьте интернет и попробуйте ещё раз.', 'Jazyk sa nepodarilo načítať. Skontrolujte internet a skúste znova.'),
  bad: L('Check the values you entered.', 'Проверьте введённые значения.', 'Skontrolujte zadané hodnoty.'),
};
const edited = {}, values = {}; // what the reader typed, kept while the page is open (also on language switch)

function liveBlock(name) {
  const [kind, title, hint, code] = EXAMPLES[name], src = edited[name] ?? code.trim();
  return `<section class="live" data-live="${name}"><p class="cap"><strong>${esc(tr(title))}</strong><span class="mute small">${kind === 'sql' ? 'SQL' : 'Python'}</span></p>
  <textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="${tr(LT.code)}: ${esc(tr(title))}" rows="${src.split('\n').length + 1}">${esc(src)}</textarea>
  <div class="row"><button class="primary" data-do="run">${tr(LT.run)}</button><button data-do="restore">${tr(LT.reset)}</button></div>
  <div class="out" aria-live="polite"></div><p class="mute small">${esc(tr(hint))}</p></section>`;
}
async function runBlock(box) {
  const name = box.dataset.live, out = box.querySelector('.out'), btn = box.querySelector('[data-do=run]');
  btn.disabled = true;
  out.innerHTML = `<p class="mute">${tr(LT.running)}</p>`;
  const r = await runCode(EXAMPLES[name][0], box.querySelector('textarea').value);
  btn.disabled = false;
  const text = r.out.filter(x => typeof x === 'string').join('\n'), tables = r.out.filter(x => typeof x !== 'string').map(sqlTable).join('');
  out.innerHTML = (text ? `<pre>${esc(text)}</pre>` : '') + tables + (r.error ? `<pre class="err">${esc(r.error)}</pre>` : '') + (r.stopped || r.offline ? `<p>${tr(r.stopped ? LT.stopped : LT.offline)}</p>` : '') || `<p class="mute">${tr(LT.empty)}</p>`;
}

// ---------- widgets ----------
const cell = c => typeof c === 'number' ? String(c) : tr(c);
const grid = (rows, head) => `<div class="table"><table>${head ? `<tr>${head.map(c => `<th>${cell(c)}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const need = ok => { if (!ok) throw Error('input'); };
const nums = (s, max) => { const a = s.split(/[\s,;]+/).filter(Boolean).map(Number); need(a.length && a.length <= max && a.every(Number.isFinite)); return a; };
const whole = (s, lo, hi) => { const n = Number(String(s).trim() || NaN); need(Number.isInteger(n) && n >= lo && n <= hi); return n; };
const yn = v => v ? L('yes', 'да', 'áno') : L('no', 'нет', 'nie');
const svg = (h, body) => `<svg viewBox="0 0 360 ${h}" role="img" font-family="system-ui,sans-serif" fill="#191919">${body}</svg>`;
const txt = (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" ${o}>${esc(tr(s))}</text>`;

// Page replacement: state of the frames after every reference.
function pageSteps(refs, n, alg) {
  let f = [], order = [];
  return refs.map((r, i) => {
    const hit = f.includes(r);
    if (hit) { if (alg === 'LRU') order = [...order.filter(x => x !== r), r]; }
    else {
      if (f.length < n) f = [...f, r];
      else {
        const far = x => { const k = refs.indexOf(x, i + 1); return k < 0 ? Infinity : k; };
        const out = alg === 'OPT' ? f.reduce((a, b) => far(b) > far(a) ? b : a) : order[0];
        f = f.map(x => x === out ? r : x); order = order.filter(x => x !== out);
      }
      order = [...order, r];
    }
    return {r, f, hit};
  });
}
// Every comparison or move of a sort: array, highlighted positions, how many are finished at the end/start.
function sortSteps(a, alg) {
  a = [...a]; const out = [{a: [...a], h: []}], n = a.length, snap = (...h) => out.push({a: [...a], h}), swap = (i, j) => [a[i], a[j]] = [a[j], a[i]];
  if (alg === 'bubble') for (let i = n - 1, go = true; i > 0 && go; i--) { go = false; for (let j = 0; j < i; j++) { if (a[j] > a[j + 1]) { swap(j, j + 1); go = true; } snap(j, j + 1); } }
  if (alg === 'selection') for (let i = 0; i < n - 1; i++) { let m = i; for (let j = i + 1; j < n; j++) { if (a[j] < a[m]) m = j; snap(j, m); } if (m !== i) { swap(i, m); snap(i, m); } }
  if (alg === 'insertion') for (let i = 1; i < n; i++) for (let j = i; j > 0; j--) { const go = a[j - 1] > a[j]; if (go) swap(j - 1, j); snap(j - 1, j); if (!go) break; }
  if (alg === 'quick') (function q(l, r) { if (l >= r) return; let k = l; for (let j = l; j < r; j++) { if (a[j] < a[r]) swap(k++, j); snap(j, r); } swap(k, r); snap(k); q(l, k - 1); q(k + 1, r); })(0, n - 1);
  out.push({a: [...a], h: []});
  return out;
}
// Critical path method. Input: {name: {d, after: []}}.
function cpm(tasks) {
  const names = Object.keys(tasks), es = {}, ls = {}, busy = new Set();
  const early = n => { need(tasks[n] && !busy.has(n)); if (n in es) return es[n]; busy.add(n); const v = Math.max(0, ...tasks[n].after.map(p => early(p) + tasks[p].d)); busy.delete(n); return es[n] = v; };
  names.forEach(early);
  const end = Math.max(...names.map(n => es[n] + tasks[n].d));
  const late = n => ls[n] ??= Math.min(end, ...names.filter(m => tasks[m].after.includes(n)).map(late)) - tasks[n].d;
  names.forEach(late);
  return {end, rows: names.map(n => ({n, d: tasks[n].d, es: es[n], ls: ls[n], slack: ls[n] - es[n]}))};
}
const parseFds = s => s.toUpperCase().split(/[;\n]+/).filter(x => x.trim()).map(x => { const p = x.split(/->|→/).map(y => [...y.replace(/[\s,]/g, '')]); need(p.length === 2 && p[0].length && p[1].length && p.flat().every(c => /[A-Z]/.test(c))); return p; });
function candidateKeys(attrs, fds) {
  const all = [...new Set(attrs)].sort(), full = all.join(''), keys = [];
  const subsets = Array.from({length: 2 ** all.length - 1}, (_, m) => all.filter((_, i) => (m + 1) >> i & 1)).sort((a, b) => a.length - b.length);
  for (const s of subsets) if (!keys.some(k => [...k].every(c => s.includes(c))) && closure(s, fds) === full) keys.push(s.join(''));
  return keys;
}
// Order of transactions in an equivalent serial schedule, or null when the precedence graph has a cycle.
function serialOrder(ops) {
  const left = new Set(ops.map(o => o.t)), es = edges(ops).map(e => e.match(/\d+/g).map(Number)), order = [];
  while (left.size) { const free = [...left].sort((a, b) => a - b).find(t => !es.some(([a, b]) => b === t && left.has(a))); if (free === undefined) return null; order.push(free); left.delete(free); }
  return order;
}

// field: [key, label, default, options]  options: {lo, hi, step} slider, {list} select, none = text. hi may depend on the other values.
const WIDGETS = {
  adder: {t: L('Add two numbers in two\'s complement', 'Сложите два числа в дополнительном коде', 'Sčítajte dve čísla v dvojkovom doplnku'), f: [['a', 'A', '100'], ['b', 'B', '50'], ['w', L('Bits', 'Биты', 'Bity'), '8', {list: ['4', '8', '16']}]],
    out: v => {
      const w = +v.w, m = 2 ** w, h = m / 2, a = whole(v.a, -h, m - 1), b = whole(v.b, -h, m - 1), u = n => ((n % m) + m) % m, s = n => u(n) >= h ? u(n) - m : u(n), r = u(a + b);
      const C = u(a) + u(b) >= m, V = (s(a) < 0) === (s(b) < 0) && (s(r) < 0) !== (s(a) < 0), row = (n, x) => [n, `<code>${bin(u(x), w)}</code>`, u(x), s(x)];
      return grid([row('A', a), row('B', b), row('A + B', r)], ['', L('bits', 'биты', 'bity'), L('unsigned', 'без знака', 'bez zn.'), L('signed', 'со знаком', 'so zn.')]) +
        `<p>C = ${+C}, V = ${+V}. ${tr(V ? L('Signed overflow: the signed result is wrong.', 'Знаковое переполнение: результат со знаком неверный.', 'Pretečenie: výsledok so znamienkom je nesprávny.') : L('The signed result is right.', 'Результат со знаком верный.', 'Výsledok so znamienkom je správny.'))} ${tr(C ? L('Carry: the unsigned result is wrong.', 'Перенос: результат без знака неверный.', 'Prenos: výsledok bez znamienka je nesprávny.') : L('The unsigned result is right.', 'Результат без знака верный.', 'Výsledok bez znamienka je správny.'))}</p>`;
    }},
  float: {t: L('A number in IEEE 754, single precision', 'Число в IEEE 754, одинарная точность', 'Číslo v IEEE 754, jednoduchá presnosť'), f: [['x', L('Number', 'Число', 'Číslo'), '6.5']],
    out: v => {
      const x = Number(v.x.trim().replace(',', '.') || NaN); need(!Number.isNaN(x));
      const d = new DataView(new ArrayBuffer(4)); d.setFloat32(0, x);
      const b = d.getUint32(0).toString(2).padStart(32, '0'), e = parseInt(b.slice(1, 9), 2);
      return grid([['S', `<code>${b[0]}</code>`, b[0] === '1' ? '−' : '+'], ['E', `<code>${b.slice(1, 9)}</code>`, e === 0 || e === 255 ? L('special value', 'особое значение', 'špeciálna hodnota') : `${e} − 127 = ${e - 127}`], ['M', `<code>${b.slice(9)}</code>`, '1.M']]) +
        `<p>${tr(L('Hexadecimal', 'Шестнадцатеричный вид', 'Hexadecimálne'))}: <code>${d.getUint32(0).toString(16).toUpperCase().padStart(8, '0')}</code>. ${tr(L('Really stored', 'Реально хранится', 'Skutočne uložené'))}: ${d.getFloat32(0)}</p>`;
    }},
  pipe: {t: L('Pipeline calculator', 'Калькулятор конвейера', 'Kalkulačka zreťazenia'), f: [['n', L('Instructions', 'Команды', 'Inštrukcie'), '100', {lo: 1, hi: 200}], ['k', L('Stages', 'Ступени', 'Stupne'), '5', {lo: 1, hi: 20}], ['s', L('Lost cycles (stalls)', 'Потерянные такты', 'Stratené takty'), '0', {lo: 0, hi: 100}]],
    out: ({n, k, s}) => { n = +n; k = +k; s = +s; const c = k + n - 1 + s; return grid([[L('Without a pipeline', 'Без конвейера', 'Bez zreťazenia'), `n · k = ${n * k}`], [L('With a pipeline', 'С конвейером', 'So zreťazením'), `k + n − 1 + ${s} = ${c}`], [L('Speedup', 'Ускорение', 'Zrýchlenie'), `${fmt(n * k / c)} (${tr(L('limit', 'предел', 'limit'))} ${k})`], ['CPI', fmt(c / n)]]); }},
  pages: {t: L('Page replacement', 'Замещение страниц', 'Náhrada stránok'), f: [['r', L('References', 'Обращения', 'Odkazy'), '1 2 3 4 1 2 5 1 2 3 4 5'], ['n', L('Frames', 'Кадры', 'Rámce'), '3', {lo: 1, hi: 6}], ['a', L('Algorithm', 'Алгоритм', 'Algoritmus'), 'FIFO', {list: ['FIFO', 'LRU', 'OPT']}]],
    out: v => { const st = pageSteps(nums(v.r, 24), +v.n, v.a), miss = st.filter(x => !x.hit).length;
      return `<div class="table"><table class="cells"><tr>${st.map(x => `<th>${x.r}</th>`).join('')}</tr>${Array.from({length: +v.n}, (_, i) => `<tr>${st.map(x => `<td${x.f[i] === x.r && !x.hit ? ' class="on"' : ''}>${x.f[i] ?? ''}</td>`).join('')}</tr>`).join('')}<tr>${st.map(x => `<td class="mute">${x.hit ? '' : '✗'}</td>`).join('')}</tr></table></div><p>${tr(L('Page faults', 'Отказы страниц', 'Výpadky stránok'))}: <strong>${miss}</strong> / ${st.length}</p>`; }},
  addr: {t: L('Split an address for the cache', 'Разделите адрес для кэша', 'Rozdeľte adresu pre cache'), f: [['x', L('Address (0x… is hex)', 'Адрес (0x… — hex)', 'Adresa (0x… je hex)'), '0x1A2B4'], ['b', L('Block, bytes', 'Блок, байт', 'Blok, bajty'), '64', {list: ['16', '32', '64', '128']}], ['s', L('Sets', 'Наборы', 'Sady'), '256', {list: ['64', '128', '256', '1024']}]],
    out: v => { const x = whole(v.x, 0, 2 ** 32 - 1), b = +v.b, s = +v.s, bl = Math.floor(x / b), t = Math.floor(bl / s);
      return grid([[`tag (${32 - log2(b) - log2(s)} b)`, `<code>${t.toString(16).toUpperCase()}₁₆</code>`, `⌊${bl} / ${s}⌋ = ${t}`], [`index (${log2(s)} b)`, `<code>${bin(bl % s, log2(s))}</code>`, `${bl} mod ${s} = ${bl % s}`], [`offset (${log2(b)} b)`, `<code>${bin(x % b, log2(b))}</code>`, `${x} mod ${b} = ${x % b}`]]) + `<p>${tr(L('Block number', 'Номер блока', 'Číslo bloku'))}: ⌊${x} / ${b}⌋ = ${bl}</p>`; }},
  amdahl: {t: L("Amdahl's law", 'Закон Амдала', 'Amdahlov zákon'), f: [['p', L('Parallel part, %', 'Параллельная часть, %', 'Paralelná časť, %'), '90', {lo: 0, hi: 99}], ['n', L('Processors', 'Процессоры', 'Procesory'), '8', {lo: 1, hi: 64}]],
    out: v => { const p = v.p / 100, S = n => 1 / (1 - p + p / n), top = Math.max(2, S(64)), X = n => 30 + n * 5, Y = s => 150 - s / top * 125;
      return svg(180, `<path d="M30 15V150H352" fill="none" stroke="#bbb"/><path d="M${Array.from({length: 64}, (_, i) => `${X(i + 1)} ${Y(S(i + 1)).toFixed(1)}`).join('L')}" fill="none" stroke="#191919" stroke-width="2"/><circle cx="${X(+v.n)}" cy="${Y(S(+v.n))}" r="5"/>` + txt(16, 28, fmt(top)) + txt(16, 153, '0') + txt(191, 172, L('processors: 1 to 64', 'процессоры: от 1 до 64', 'procesory: 1 až 64'), 'style="fill:#6b6b6b"')) +
        `<p>S(${v.n}) = 1 / (${fmt(1 - p)} + ${fmt(p)} / ${v.n}) = <strong>${fmt(S(+v.n))}</strong>. ${tr(L('Limit for any number of processors', 'Предел при любом числе процессоров', 'Limit pre ľubovoľný počet procesorov'))}: ${fmt(1 / (1 - p))}</p>`; }},
  subnet: {t: L('Subnet calculator', 'Калькулятор подсети', 'Kalkulačka podsiete'), f: [['ip', L('IPv4 address', 'Адрес IPv4', 'Adresa IPv4'), '192.168.1.77'], ['p', L('Prefix', 'Префикс', 'Prefix'), '26', {lo: 8, hi: 30}]],
    out: v => { const o = v.ip.trim().split('.'); need(o.length === 4); const ip = o.reduce((s, x) => s * 256 + whole(x, 0, 255), 0), p = +v.p, size = 2 ** (32 - p), net = Math.floor(ip / size) * size, b = ip.toString(2).padStart(32, '0');
      return `<p class="bits"><strong>${b.slice(0, p)}</strong><span class="mute">${b.slice(p)}</span></p>` + grid([[L('Mask', 'Маска', 'Maska'), ip4(maskOf(p))], [L('Network', 'Сеть', 'Sieť'), ip4(net)], [L('First host', 'Первый узел', 'Prvý uzol'), ip4(net + 1)], [L('Last host', 'Последний узел', 'Posledný uzol'), ip4(net + size - 2)], ['Broadcast', ip4(net + size - 1)], [L('Usable hosts', 'Узлов', 'Uzlov'), `2^${32 - p} − 2 = ${size - 2}`]]); }},
  growth: {t: L('How fast the work grows', 'Как быстро растёт работа', 'Ako rýchlo rastie práca'), f: [['n', 'n', '20', {lo: 1, hi: 100}]],
    out: v => { const n = +v.n, time = x => { const s = x / 1e9, u = [[31557600, L('years', 'лет', 'rokov')], [86400, L('days', 'дней', 'dní')], [3600, L('h', 'ч', 'h')], [1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [0, 'ns']].find(q => s >= q[0]); return `${big(s / (u[0] || 1e-9))} ${tr(u[1])}`; }, big = x => x >= 1e6 ? x.toExponential(1).replace('e+', ' · 10^') : fmt(x);
      return grid([['log₂ n', log2(n)], ['n', n], ['n log₂ n', n * log2(n)], ['n²', n * n], ['n³', n ** 3], ['2ⁿ', 2 ** n]].map(([k, x]) => [k, big(x), time(x)]), ['f(n)', L('steps', 'шаги', 'kroky'), L('time at 10⁹ steps/s', 'время при 10⁹ шагов/с', 'čas pri 10⁹ krokov/s')]); }},
  sort: {t: L('Sorting step by step', 'Сортировка по шагам', 'Triedenie krok za krokom'), f: [['a', L('Numbers', 'Числа', 'Čísla'), '7 3 9 1 5 8 2'], ['g', L('Algorithm', 'Алгоритм', 'Algoritmus'), 'bubble', {list: ['bubble', 'selection', 'insertion', 'quick']}], ['s', L('Step: move the slider', 'Шаг: двигайте ползунок', 'Krok: posúvajte jazdec'), '0', {lo: 0, hi: v => sortSteps(sortable(v.a), v.g).length - 1}]],
    out: v => { const st = sortSteps(sortable(v.a), v.g), x = st[Math.min(+v.s, st.length - 1)], max = Math.max(...x.a), w = 340 / x.a.length;
      return svg(150, x.a.map((n, i) => { const h = 10 + n / (max || 1) * 105; return `<rect x="${10 + i * w + 2}" y="${125 - h}" width="${w - 4}" height="${h}" rx="3" fill="${x.h.includes(i) ? '#191919' : '#dcdcda'}"/>` + txt(10 + i * w + w / 2, 142, String(n)); }).join('')) + `<p>${tr(L('Steps in total', 'Всего шагов', 'Krokov spolu'))}: ${st.length - 2}. ${tr(L('Dark bars are being compared or moved.', 'Тёмные столбцы сравниваются или переставляются.', 'Tmavé stĺpce sa porovnávajú alebo presúvajú.'))}</p>`; }},
  tree: {t: L('Build a binary search tree', 'Постройте двоичное дерево поиска', 'Zostavte binárny vyhľadávací strom'), f: [['k', L('Keys in order of insertion', 'Ключи в порядке вставки', 'Kľúče v poradí vkladania'), '50 30 70 20 40 60 80']],
    out: v => { const ks = [...new Set(nums(v.k, 15))], root = bst(ks), H = height(root), order = walk.in(root), X = k => 360 * (order.indexOf(k) + .5) / order.length, Y = d => 20 + d * 38, r = Math.min(14, 170 / order.length);
      const draw = (n, d) => n ? [n.l, n.r].filter(Boolean).map(c => `<path d="M${X(n.k)} ${Y(d)}L${X(c.k)} ${Y(d + 1)}" stroke="#191919"/>`).join('') + draw(n.l, d + 1) + draw(n.r, d + 1) + `<circle cx="${X(n.k)}" cy="${Y(d)}" r="${r}" fill="#fff" stroke="#191919"/><text x="${X(n.k)}" y="${Y(d) + 4}" text-anchor="middle" font-size="${r < 13 ? 9 : 12}">${n.k}</text>` : '';
      return svg(Y(H - 1) + 22, draw(root, 0)) + grid([['Preorder', list(walk.pre(root))], ['Inorder', list(order)], ['Postorder', list(walk.post(root))], [L('Levels', 'Уровней', 'Úrovní'), `${H} (${tr(L('minimum', 'минимум', 'minimum'))} ${Math.ceil(log2(ks.length + 1))})`]]) + `<p class="mute small">${tr(L('Try sorted keys 1 2 3 4 5: the tree becomes a list.', 'Попробуйте ключи по порядку 1 2 3 4 5: дерево станет списком.', 'Skúste zoradené kľúče 1 2 3 4 5: zo stromu bude zoznam.'))}</p>`; }},
  fd: {t: L('Closure and candidate keys', 'Замыкание и потенциальные ключи', 'Uzáver a kandidátske kľúče'), f: [['r', L('Attributes', 'Атрибуты', 'Atribúty'), 'ABCDE'], ['f', L('Dependencies', 'Зависимости', 'Závislosti'), 'AB->C; C->D; D->E'], ['x', L('Closure of', 'Замыкание для', 'Uzáver pre'), 'C']],
    out: v => { const a = [...new Set(v.r.toUpperCase().replace(/[^A-Z]/g, ''))], fds = parseFds(v.f), x = [...v.x.toUpperCase().replace(/[^A-Z]/g, '')]; need(a.length && a.length <= 8 && x.length && [...x, ...fds.flat(2)].every(c => a.includes(c)));
      const ks = candidateKeys(a, fds), prime = new Set(ks.join('')), nt = fds.flatMap(([l, r]) => r.filter(c => !l.includes(c)).map(c => [l, c])), sup = l => closure(l, fds) === [...a].sort().join('');
      const bc = nt.every(([l]) => sup(l)), n3 = nt.every(([l, c]) => sup(l) || prime.has(c));
      return grid([[`${x.join('')}⁺`, closure(x, fds)], [L('Candidate keys', 'Потенциальные ключи', 'Kandidátske kľúče'), ks.join(', ')], ['3NF', yn(n3)], ['BCNF', yn(bc)]]); }},
  schedule: {t: L('Is the schedule serialisable?', 'Сериализуемо ли расписание?', 'Je rozvrh serializovateľný?'), f: [['s', L('Schedule', 'Расписание', 'Rozvrh'), 'R1(A) W2(A) W1(A)']],
    out: v => { const ops = v.s.toUpperCase().split(/[\s,;]+/).filter(Boolean).map(x => { const m = x.match(/^([RW])([1-9])\(([A-Z])\)$/); need(m); return {o: m[1], t: +m[2], x: m[3]}; }); need(ops.length && ops.length <= 30);
      const es = edges(ops), o = serialOrder(ops);
      return grid([[L('Edges', 'Рёбра графа', 'Hrany grafu'), es.join(',  ') || '—'], [L('Cycle', 'Цикл', 'Cyklus'), yn(!o)], [L('Conflict-serialisable', 'Сериализуемо по конфликтам', 'Konfliktovo serializovateľný'), o ? `${tr(yn(1))}: ${o.map(t => 'T' + t).join(' → ')}` : yn(0)]]) + `<p class="mute small">${tr(L('R1(A) means that T1 reads A, W2(A) that T2 writes A.', 'R1(A) — T1 читает A, W2(A) — T2 пишет A.', 'R1(A) znamená, že T1 číta A, W2(A), že T2 zapisuje A.'))}</p>`; }},
  quorum: {t: L('Quorum', 'Кворум', 'Kvórum'), f: [['n', L('N, copies', 'N, копий', 'N, kópií'), '3', {lo: 1, hi: 7}], ['w', L('W, confirm a write', 'W, подтверждают запись', 'W, potvrdia zápis'), '2', {lo: 1, hi: v => +v.n}], ['r', L('R, are read', 'R, читаются', 'R, čítajú sa'), '2', {lo: 1, hi: v => +v.n}]],
    out: v => { const n = +v.n, w = Math.min(n, v.w), r = Math.min(n, v.r), cell = (i, on) => `<rect x="${20 + i * 46}" y="${on.y}" width="38" height="24" rx="4" fill="${on.v ? '#191919' : '#fff'}" stroke="#191919"/>`;
      return svg(76, Array.from({length: n}, (_, i) => cell(i, {y: 6, v: i < w}) + cell(i, {y: 40, v: i >= n - r})).join('') + txt(348, 23, 'W') + txt(348, 57, 'R')) +
        `<p>R + W = ${r + w}, N = ${n}. ${tr(r + w > n ? L('The sets overlap: a read always meets the latest write.', 'Наборы пересекаются: чтение всегда увидит последнюю запись.', 'Množiny sa prekrývajú: čítanie vždy nájde posledný zápis.') : L('The sets may not overlap: a read can return old data.', 'Наборы могут не пересечься: чтение может вернуть старые данные.', 'Množiny sa nemusia prekrývať: čítanie môže vrátiť staré údaje.'))} ${tr(L('A write survives the failure of', 'Запись переживёт отказ узлов', 'Zápis prežije výpadok uzlov'))}: ${n - w}</p>`; }},
  cpm: {t: L('Critical path', 'Критический путь', 'Kritická cesta'), f: [['t', L('Tasks: name duration predecessors', 'Задачи: имя длительность предшественники', 'Úlohy: názov trvanie predchodcovia'), 'A 3; B 2 A; C 4 A; D 5 B; E 2 C,D']],
    out: v => { const ts = {}; for (const x of v.t.split(/[;\n]+/).filter(x => x.trim())) { const [n, d, ...p] = x.trim().split(/[\s,]+/); need(n.length <= 6 && !Object.hasOwn(ts, n)); ts[n] = {d: whole(d, 1, 1000), after: p}; } const names = Object.keys(ts); need(names.length && names.length <= 15 && names.every(n => ts[n].after.every(p => Object.hasOwn(ts, p))));
      const {end, rows} = cpm(ts), X = t => 40 + t / end * 310;
      return svg(rows.length * 24 + 24, rows.map((r, i) => txt(18, 21 + i * 24, r.n) + `<rect x="${X(r.es)}" y="${8 + i * 24}" width="${X(r.d) - 40}" height="17" rx="3" fill="${r.slack ? '#dcdcda' : '#191919'}"/>`).join('') + txt(40, rows.length * 24 + 20, '0') + txt(345, rows.length * 24 + 20, String(end))) +
        grid(rows.map(r => [esc(r.n), r.d, r.es, r.ls, r.slack]), [L('Task', 'Задача', 'Úloha'), L('Days', 'Дни', 'Dni'), 'ES', 'LS', L('Slack', 'Резерв', 'Rezerva')]) + `<p>${tr(L('Project length', 'Длина проекта', 'Dĺžka projektu'))}: <strong>${end}</strong>. ${tr(L('Critical (dark) tasks', 'Критические (тёмные) задачи', 'Kritické (tmavé) úlohy'))}: ${rows.filter(r => !r.slack).map(r => esc(r.n)).join(', ')}</p>`; }},
};
const sortable = s => { const a = nums(s, 12); need(a.every(n => n >= 0 && n <= 999)); return a; };

function widgetBlock(name) {
  const w = WIDGETS[name], v = values[name] ||= Object.fromEntries(w.f.map(([k, , d]) => [k, d]));
  const field = ([k, label, , o]) => `<label><span>${tr(label)}${o && 'lo' in o ? `: <output data-val="${k}">${v[k]}</output>` : ''}</span>${o?.list ? `<select data-key="${k}">${o.list.map(x => `<option ${x === v[k] ? 'selected' : ''}>${x}</option>`).join('')}</select>` : o ? `<input type="range" data-key="${k}" min="${o.lo}" max="${limit(w, k, v)}" value="${v[k]}">` : `<input type="text" data-key="${k}" value="${esc(v[k])}" autocomplete="off" autocapitalize="off" spellcheck="false">`}</label>`;
  return `<section class="live" data-widget="${name}"><p class="cap"><strong>${esc(tr(w.t))}</strong></p><div class="fields">${w.f.map(field).join('')}</div><div class="out" aria-live="polite">${widgetOut(name)}</div></section>`;
}
function limit(w, k, v) { const hi = w.f.find(f => f[0] === k)[3].hi; try { return typeof hi === 'function' ? hi(v) : hi; } catch { return v[k]; } }
function widgetOut(name) { try { return WIDGETS[name].out(values[name]); } catch { return `<p>${tr(LT.bad)}</p>`; } }
function widgetInput(el) {
  const box = el.closest('[data-widget]'), name = box.dataset.widget, w = WIDGETS[name], v = values[name];
  v[el.dataset.key] = el.value;
  for (const r of box.querySelectorAll('input[type=range]')) { r.max = limit(w, r.dataset.key, v); v[r.dataset.key] = r.value; box.querySelector(`[data-val="${r.dataset.key}"]`).textContent = r.value; }
  box.querySelector('.out').innerHTML = widgetOut(name);
}
