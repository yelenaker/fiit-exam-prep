topic('d1', 'Algorithms and complexity | Алгоритмы и сложность | Algoritmus a jeho zložitosť', String.raw`
h What an algorithm is | Что такое алгоритм | Čo je algoritmus
p An algorithm is an exact procedure that solves a class of problems. Its properties: <b>finiteness</b> (it ends), <b>definiteness</b> (every step is clear), <b>generality</b> (works for all valid inputs), <b>inputs and outputs</b>, <b>effectiveness</b> (steps can really be done). | Алгоритм — точная процедура, решающая класс задач. Свойства: <b>конечность</b> (завершается), <b>определённость</b> (каждый шаг однозначен), <b>массовость</b> (работает для всех допустимых входов), <b>входы и выходы</b>, <b>выполнимость</b> шагов. | Algoritmus je presný postup riešenia triedy úloh. Vlastnosti: <b>konečnosť</b> (skončí), <b>jednoznačnosť</b> (každý krok je jasný), <b>hromadnosť</b> (funguje pre všetky prípustné vstupy), <b>vstupy a výstupy</b>, <b>vykonateľnosť</b> krokov.
h Asymptotic notation | Асимптотические обозначения | Asymptotická notácia
l <b>O(f)</b>: grows at most as fast as f (upper bound). | <b>O(f)</b>: растёт не быстрее f (верхняя граница). | <b>O(f)</b>: rastie najviac tak rýchlo ako f (horný odhad).
l <b>Ω(f)</b>: grows at least as fast as f (lower bound). | <b>Ω(f)</b>: растёт не медленнее f (нижняя граница). | <b>Ω(f)</b>: rastie aspoň tak rýchlo ako f (dolný odhad).
l <b>Θ(f)</b>: both at once (tight bound). | <b>Θ(f)</b>: и то и другое (точная граница). | <b>Θ(f)</b>: oboje naraz (tesný odhad).
p Do not mix the bounds with cases: best, average and worst case say <i>which input</i> we look at; O, Ω, Θ say <i>how we bound</i> the function. | Не путайте границы со случаями: лучший, средний и худший говорят, <i>какой вход</i> мы берём; O, Ω, Θ — <i>как оцениваем</i> функцию. | Nezamieňajte odhady s prípadmi: najlepší, priemerný a najhorší hovoria, <i>aký vstup</i> berieme; O, Ω, Θ hovoria, <i>ako odhadujeme</i> funkciu.
d growth
c O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)
h How to count | Как считать | Ako počítať
l Drop constants and lower terms: 3n² + 5n + 7 is Θ(n²). | Отбрасывайте константы и младшие члены: 3n² + 5n + 7 — это Θ(n²). | Vynechajte konštanty a nižšie členy: 3n² + 5n + 7 je Θ(n²).
l Consecutive blocks: take the larger. Nested loops: multiply. Halving: log n. | Блоки подряд: берём больший. Вложенные циклы: умножаем. Деление пополам: log n. | Bloky za sebou: berieme väčší. Vnorené cykly: násobíme. Delenie na polovicu: log n.
l Master theorem for T(n) = a·T(n/b) + Θ(nᵏ): compare k with log_b a. | Основная теорема для T(n) = a·T(n/b) + Θ(nᵏ): сравните k и log_b a. | Master teoréma pre T(n) = a·T(n/b) + Θ(nᵏ): porovnajte k a log_b a.
c k < log_b a  →  Θ(n^(log_b a))
c k = log_b a  →  Θ(nᵏ log n)
c k > log_b a  →  Θ(nᵏ)
h Sorting and searching | Сортировка и поиск | Triedenie a vyhľadávanie
th Algorithm ; Best ; Average ; Worst ; Stable | Алгоритм ; Лучший ; Средний ; Худший ; Устойчив | Algoritmus ; Najlepší ; Priemerný ; Najhorší ; Stabilný
tr Insertion sort ; n ; n² ; n² ; yes | Вставками ; n ; n² ; n² ; да | Vkladaním ; n ; n² ; n² ; áno
tr Selection sort ; n² ; n² ; n² ; no | Выбором ; n² ; n² ; n² ; нет | Výberom ; n² ; n² ; n² ; nie
tr Merge sort ; n log n ; n log n ; n log n ; yes | Слиянием ; n log n ; n log n ; n log n ; да | Zlučovaním ; n log n ; n log n ; n log n ; áno
tr Quicksort ; n log n ; n log n ; n² ; no | Быстрая ; n log n ; n log n ; n² ; нет | Quicksort ; n log n ; n log n ; n² ; nie
tr Heapsort ; n log n ; n log n ; n log n ; no | Пирамидальная ; n log n ; n log n ; n log n ; нет | Heapsort ; n log n ; n log n ; n log n ; nie
tr Binary search ; 1 ; log n ; log n ; – | Бинарный поиск ; 1 ; log n ; log n ; – | Binárne vyhľadávanie ; 1 ; log n ; log n ; –
T Big O | O-большое | Veľké O | Asymptotic upper bound of a function | Асимптотическая верхняя граница функции | Asymptotický horný odhad funkcie
T Big Omega (Ω) | Омега (Ω) | Omega (Ω) | Asymptotic lower bound of a function | Асимптотическая нижняя граница функции | Asymptotický dolný odhad funkcie
T Big Theta (Θ) | Тета (Θ) | Théta (Θ) | Asymptotically tight bound from both sides | Асимптотически точная граница с обеих сторон | Asymptoticky tesný odhad z oboch strán
T Finiteness | Конечность | Konečnosť | The algorithm ends after a limited number of steps | Алгоритм завершается за ограниченное число шагов | Algoritmus skončí po obmedzenom počte krokov
T Generality | Массовость | Hromadnosť | The algorithm solves a whole class of inputs, not a single one | Алгоритм решает целый класс задач, а не одну | Algoritmus rieši celú triedu úloh, nie jednu
T Definiteness | Определённость | Jednoznačnosť (determinovanosť) | Every step is stated precisely and without ambiguity | Каждый шаг задан точно и однозначно | Každý krok je určený presne a jednoznačne
T Space complexity | Пространственная сложность | Pamäťová zložitosť | Amount of memory needed as a function of input size | Объём памяти в зависимости от размера входа | Množstvo pamäte v závislosti od veľkosti vstupu
T Stable sort | Устойчивая сортировка | Stabilné triedenie | Keeps the original order of elements with equal keys | Сохраняет исходный порядок элементов с равными ключами | Zachováva pôvodné poradie prvkov s rovnakým kľúčom
T Divide and conquer | Разделяй и властвуй | Rozdeľuj a panuj | Splits a problem into smaller ones and combines their results | Делит задачу на меньшие и объединяет результаты | Rozdelí problém na menšie a spojí ich výsledky
T Dynamic programming | Динамическое программирование | Dynamické programovanie | Stores results of overlapping subproblems so they are solved once | Запоминает ответы повторяющихся подзадач, чтобы решать их один раз | Ukladá výsledky prekrývajúcich sa podproblémov, aby sa riešili iba raz
T Greedy algorithm | Жадный алгоритм | Pažravý (greedy) algoritmus | Always takes the option that is best at the moment | Всегда берёт вариант, лучший в данный момент | Vždy vyberie momentálne najlepšiu možnosť
+ Binary search requires a sorted array. | Бинарный поиск требует отсортированного массива. | Binárne vyhľadávanie vyžaduje utriedené pole.
+ Merge sort takes Θ(n log n) even in the worst case. | Сортировка слиянием занимает Θ(n log n) даже в худшем случае. | Triedenie zlučovaním trvá Θ(n log n) aj v najhoršom prípade.
+ Quicksort takes O(n²) in the worst case. | Быстрая сортировка в худшем случае занимает O(n²). | Quicksort trvá v najhoršom prípade O(n²).
+ If f is Θ(g), then f is both O(g) and Ω(g). | Если f = Θ(g), то f = O(g) и f = Ω(g). | Ak f = Θ(g), potom f = O(g) aj f = Ω(g).
+ Insertion sort is fast on nearly sorted data. | Сортировка вставками быстра на почти отсортированных данных. | Triedenie vkladaním je rýchle pre takmer utriedené údaje.
+ Any comparison sort needs Ω(n log n) comparisons in the worst case. | Любой сортировке сравнениями в худшем случае нужно Ω(n log n) сравнений. | Každé triedenie porovnávaním potrebuje v najhoršom prípade Ω(n log n) porovnaní.
- An O(n) algorithm is faster than an O(n²) algorithm for every input. | Алгоритм O(n) быстрее алгоритма O(n²) на любом входе. | Algoritmus O(n) je rýchlejší než O(n²) pre každý vstup.
> For small n the constants can decide. | При малых n могут решать константы. | Pri malom n môžu rozhodnúť konštanty.
- The base of the logarithm changes the complexity class O(log n). | Основание логарифма меняет класс O(log n). | Základ logaritmu mení triedu zložitosti O(log n).
> Different bases differ only by a constant. | Разные основания отличаются лишь константой. | Rôzne základy sa líšia len konštantou.
- Big O always describes the worst case only. | O-большое описывает только худший случай. | Veľké O vždy opisuje iba najhorší prípad.
> O is an upper bound and can be used for any case. | O — верхняя граница, её можно применять к любому случаю. | O je horný odhad, použiteľný pre ľubovoľný prípad.
- Quicksort is a stable sort in its usual form. | Быстрая сортировка в обычном виде устойчива. | Quicksort je v bežnej podobe stabilný.
> Swapping over long distances breaks the order of equal keys. | Дальние обмены нарушают порядок равных ключей. | Výmeny na veľkú vzdialenosť porušia poradie rovnakých kľúčov.
- Linear search needs sorted data. | Линейный поиск требует отсортированных данных. | Lineárne vyhľadávanie vyžaduje utriedené údaje.
> It checks elements one by one in any order. | Он проверяет элементы по одному в любом порядке. | Kontroluje prvky po jednom v ľubovoľnom poradí.
- An algorithm may run forever and still be an algorithm. | Алгоритм может работать бесконечно и оставаться алгоритмом. | Algoritmus môže bežať donekonečna a stále je algoritmom.
> Finiteness is a basic property. | Конечность — основное свойство. | Konečnosť je základná vlastnosť.
?2 When does quicksort with the first element as pivot reach its worst case? | Когда быстрая сортировка с первым элементом в роли опорного работает хуже всего? | Kedy má quicksort s prvým prvkom ako pivotom najhorší prípad?
* When the array is already sorted | Когда массив уже отсортирован | Keď je pole už utriedené
x When the array is random | Когда массив случайный | Keď je pole náhodné
x When the pivot is always the median | Когда опорный всегда медиана | Keď je pivot vždy medián
x When the length is a power of two | Когда длина — степень двойки | Keď je dĺžka mocninou dvojky
> Every split leaves n − 1 elements on one side. | Каждое деление оставляет n − 1 элемент с одной стороны. | Každé delenie nechá n − 1 prvkov na jednej strane.
`);

topic('d2', 'Abstract data types | Абстрактные типы данных | Abstraktné typy údajov', String.raw`
h Idea | Идея | Princíp
p An abstract data type (ADT) says <b>what</b> can be done with data, not <b>how</b> it is stored. The user knows only the operations and their meaning. The same ADT can have several implementations: a stack may be an array or a linked list. | Абстрактный тип данных (АТД) говорит, <b>что</b> можно делать с данными, а не <b>как</b> они хранятся. Пользователь знает только операции и их смысл. У одного АТД может быть несколько реализаций: стек — это массив или связный список. | Abstraktný typ údajov (ATÚ) hovorí, <b>čo</b> možno s údajmi robiť, nie <b>ako</b> sú uložené. Používateľ pozná iba operácie a ich význam. Jeden ATÚ môže mať viac implementácií: zásobník ako pole alebo spájaný zoznam.
d stackqueue
h Algebraic specification | Алгебраическая спецификация | Algebraická špecifikácia
p It has two parts. The <b>signature</b> lists sorts (types) and operations with input and output types. The <b>axioms</b> are equations that define the meaning of operations. | Состоит из двух частей. <b>Сигнатура</b> перечисляет сорта (типы) и операции с типами входов и выходов. <b>Аксиомы</b> — равенства, задающие смысл операций. | Má dve časti. <b>Signatúra</b> vymenúva druhy (typy) a operácie s typmi vstupov a výstupov. <b>Axiómy</b> sú rovnosti, ktoré určujú význam operácií.
c sorts: Stack, Elem, Bool
c new:            → Stack
c push:  Stack × Elem → Stack
c pop:   Stack → Stack
c top:   Stack → Elem
c empty: Stack → Bool
c 
c pop(push(s, x))   = s
c top(push(s, x))   = x
c empty(new)        = true
c empty(push(s, x)) = false
c pop(new) = error,  top(new) = error
p For a queue the axioms need a condition, because we add at one end and remove at the other: | Для очереди в аксиомах нужно условие, потому что добавляем с одного конца, а берём с другого: | Pri rade potrebujú axiómy podmienku, lebo pridávame na jednom konci a odoberáme na druhom:
c front(add(q, x))  = if empty(q) then x   else front(q)
c remove(add(q, x)) = if empty(q) then new else add(remove(q), x)
l <b>Constructors</b> create every value (new, push). <b>Selectors / observers</b> read (top, empty). <b>Modifiers</b> change (pop). | <b>Конструкторы</b> создают любое значение (new, push). <b>Наблюдатели</b> читают (top, empty). <b>Модификаторы</b> меняют (pop). | <b>Konštruktory</b> vytvoria každú hodnotu (new, push). <b>Pozorovatelia</b> čítajú (top, empty). <b>Modifikátory</b> menia (pop).
h Typical ADTs | Типичные АТД | Typické ATÚ
th ADT ; Rule ; Use | АТД ; Правило ; Применение | ATÚ ; Pravidlo ; Použitie
tr Stack ; LIFO ; calls, undo, brackets | Стек ; LIFO ; вызовы, отмена, скобки | Zásobník ; LIFO ; volania, undo, zátvorky
tr Queue ; FIFO ; printing, BFS | Очередь ; FIFO ; печать, BFS | Rad ; FIFO ; tlač, BFS
tr Priority queue ; highest priority first ; scheduling, Dijkstra | Очередь с приоритетом ; сначала важнейший ; планирование, Дейкстра | Prioritný rad ; najvyššia priorita prvá ; plánovanie, Dijkstra
tr Set ; no duplicates ; membership | Множество ; без повторов ; проверка принадлежности | Množina ; bez duplicít ; príslušnosť
tr Dictionary (map) ; key → value ; lookup | Словарь ; ключ → значение ; поиск | Slovník (mapa) ; kľúč → hodnota ; vyhľadávanie
T Abstract data type | Абстрактный тип данных | Abstraktný typ údajov | Set of values and operations described independently of the implementation | Множество значений и операций, описанное независимо от реализации | Množina hodnôt a operácií opísaná nezávisle od implementácie
T Signature | Сигнатура | Signatúra | List of operations with the types of their inputs and outputs | Список операций с типами входов и выходов | Zoznam operácií s typmi vstupov a výstupov
T Axioms | Аксиомы | Axiómy | Equations that define the meaning of operations | Равенства, задающие смысл операций | Rovnosti, ktoré definujú význam operácií
T Stack | Стек | Zásobník | The last element inserted is removed first | Последний добавленный элемент извлекается первым | Posledný vložený prvok sa vyberie ako prvý
T Queue | Очередь | Rad (front) | The first element inserted is removed first | Первый добавленный элемент извлекается первым | Prvý vložený prvok sa vyberie ako prvý
T Priority queue | Очередь с приоритетом | Prioritný rad | The element with the highest priority is removed first | Первым извлекается элемент с наивысшим приоритетом | Ako prvý sa vyberie prvok s najvyššou prioritou
T Set | Множество | Množina | Collection of unique elements without order | Набор уникальных элементов без порядка | Kolekcia jedinečných prvkov bez poradia
T Dictionary (map) | Словарь (map) | Slovník (mapa) | Stores values that are found by a unique key | Хранит значения, которые находят по уникальному ключу | Ukladá hodnoty vyhľadávané podľa jedinečného kľúča
T Deque | Дек | Obojstranný rad (deque) | Elements can be added and removed at both ends | Элементы можно добавлять и удалять с обоих концов | Prvky možno pridávať a odoberať na oboch koncoch
T Constructor operation | Операция-конструктор | Konštruktor (operácia) | Operation from which every value of the type can be built | Операция, из которой строится любое значение типа | Operácia, ktorou sa dá zostaviť každá hodnota typu
+ An ADT hides the way the data is stored. | АТД скрывает способ хранения данных. | ATÚ skrýva spôsob uloženia údajov.
+ The axiom top(push(s, x)) = x holds for a stack. | Для стека верна аксиома top(push(s, x)) = x. | Pre zásobník platí axióma top(push(s, x)) = x.
+ A stack can be implemented with an array or a linked list. | Стек можно реализовать массивом или связным списком. | Zásobník možno implementovať poľom alebo spájaným zoznamom.
+ A signature alone does not define what the operations mean. | Одна сигнатура не определяет смысл операций. | Samotná signatúra neurčuje význam operácií.
+ A priority queue is usually implemented with a heap. | Очередь с приоритетом обычно реализуют кучей. | Prioritný rad sa zvyčajne implementuje haldou.
+ Function calls in a program are managed with a stack. | Вызовы функций в программе управляются стеком. | Volania funkcií v programe sa riadia zásobníkom.
- A queue follows the LIFO rule. | Очередь работает по правилу LIFO. | Rad pracuje podľa pravidla LIFO.
> A queue is FIFO, a stack is LIFO. | Очередь — FIFO, стек — LIFO. | Rad je FIFO, zásobník LIFO.
- An ADT specifies whether data is stored in an array or a list. | АТД указывает, хранятся данные в массиве или списке. | ATÚ určuje, či sú údaje v poli alebo zozname.
> That is an implementation decision. | Это решение на уровне реализации. | To je rozhodnutie implementácie.
- The axiom pop(push(s, x)) = x holds for a stack. | Для стека верна аксиома pop(push(s, x)) = x. | Pre zásobník platí axióma pop(push(s, x)) = x.
> pop returns the stack without the top: the result is s. | pop возвращает стек без вершины, то есть s. | pop vráti zásobník bez vrcholu, teda s.
- A set can contain the same element twice. | Множество может содержать элемент дважды. | Množina môže obsahovať ten istý prvok dvakrát.
> That would be a multiset (bag). | Это было бы мультимножество. | To by bola multimnožina.
- Axioms describe the running time of operations. | Аксиомы описывают время работы операций. | Axiómy opisujú čas vykonania operácií.
> They describe behaviour, not speed. | Они описывают поведение, а не скорость. | Opisujú správanie, nie rýchlosť.
- A priority queue always returns the oldest element. | Очередь с приоритетом всегда возвращает самый старый элемент. | Prioritný rad vždy vráti najstarší prvok.
> It returns the element with the highest priority. | Она возвращает элемент с наивысшим приоритетом. | Vráti prvok s najvyššou prioritou.
?3 Which axiom belongs to a set? | Какая аксиома относится к множеству? | Ktorá axióma patrí množine?
* insert(insert(s, x), x) = insert(s, x)
x top(insert(s, x)) = x
x insert(insert(s, x), y) = insert(s, x)
x remove(insert(s, x)) = s
> Inserting an element that is already there changes nothing. | Повторная вставка элемента ничего не меняет. | Opakované vloženie prvku nič nezmení.
% Which ADT fits best? | Какой АТД подходит лучше всего? | Ktorý ATÚ je najvhodnejší?
= s | Stack | Стек | Zásobník
= q | Queue | Очередь | Rad
= p | Priority queue | Очередь с приоритетом | Prioritný rad
= d | Dictionary | Словарь | Slovník
@ s | Undo in a text editor | Отмена действий в редакторе | Vrátenie zmien v editore
@ s | Checking matching brackets | Проверка парных скобок | Kontrola párovania zátvoriek
@ s | Depth-first search without recursion | Обход в глубину без рекурсии | Prehľadávanie do hĺbky bez rekurzie
@ q | Documents waiting for one printer | Документы, ожидающие один принтер | Dokumenty čakajúce na jednu tlačiareň
@ q | Breadth-first search | Обход в ширину | Prehľadávanie do šírky
@ p | Patients in an emergency room by severity | Пациенты в приёмном покое по тяжести | Pacienti na pohotovosti podľa závažnosti
@ p | Choosing the nearest vertex in Dijkstra's algorithm | Выбор ближайшей вершины в алгоритме Дейкстры | Výber najbližšieho vrcholu v Dijkstrovom algoritme
@ d | Finding a phone number by name | Поиск телефона по имени | Vyhľadanie čísla podľa mena
@ d | Counting how often each word occurs | Подсчёт частоты каждого слова | Počítanie výskytov slov
`);

topic('d3', 'Data structures | Структуры данных | Štruktúry údajov', String.raw`
h Costs at a glance | Сравнение стоимости | Porovnanie zložitostí
th Structure ; Access / search ; Insert ; Note | Структура ; Доступ / поиск ; Вставка ; Замечание | Štruktúra ; Prístup / hľadanie ; Vloženie ; Poznámka
tr Array ; index O(1), search O(n) ; O(n) ; compact, good for cache | Массив ; индекс O(1), поиск O(n) ; O(n) ; компактен, дружит с кэшем | Pole ; index O(1), hľadanie O(n) ; O(n) ; kompaktné, vhodné pre cache
tr Linked list ; O(n) ; O(1) at a known place ; extra pointers | Связный список ; O(n) ; O(1) в известном месте ; лишние указатели | Spájaný zoznam ; O(n) ; O(1) na známom mieste ; ukazovatele navyše
tr BST ; O(h) ; O(h) ; h from log n to n | BST ; O(h) ; O(h) ; h от log n до n | BST ; O(h) ; O(h) ; h od log n po n
tr AVL ; O(log n) ; O(log n) ; rotations | AVL ; O(log n) ; O(log n) ; повороты | AVL ; O(log n) ; O(log n) ; rotácie
tr Heap ; min or max O(1) ; O(log n) ; priority queue | Куча ; min или max O(1) ; O(log n) ; очередь с приоритетом | Halda ; min alebo max O(1) ; O(log n) ; prioritný rad
tr Hash table ; O(1) average, O(n) worst ; O(1) average ; no order | Хеш-таблица ; O(1) в среднем, O(n) в худшем ; O(1) в среднем ; нет порядка | Hašovacia tabuľka ; O(1) priemerne, O(n) najhoršie ; O(1) priemerne ; bez poradia
h Binary search tree and heap | Двоичное дерево поиска и куча | Binárny vyhľadávací strom a halda
d trees
p <b>BST</b>: everything in the left subtree is smaller, everything in the right one is larger. An inorder traversal gives sorted data. Inserting sorted data turns the tree into a list. <b>AVL</b> keeps the heights of both subtrees within 1 using rotations. | <b>BST</b>: слева всё меньше, справа всё больше. Обход inorder даёт отсортированные данные. Вставка уже отсортированных данных превращает дерево в список. <b>AVL</b> держит разницу высот поддеревьев не больше 1 с помощью поворотов. | <b>BST</b>: v ľavom podstrome je všetko menšie, v pravom väčšie. Prechod inorder dá utriedené údaje. Vkladanie utriedených údajov zmení strom na zoznam. <b>AVL</b> udržiava rozdiel výšok podstromov najviac 1 pomocou rotácií.
c preorder: root, left, right     inorder: left, root, right     postorder: left, right, root
p <b>Heap</b>: a complete binary tree where the parent is not larger (min-heap) than its children. It is stored in an array: children of index i are 2i+1 and 2i+2. | <b>Куча</b>: полное двоичное дерево, где родитель не больше детей (min-heap). Хранится в массиве: дети индекса i — это 2i+1 и 2i+2. | <b>Halda</b>: úplný binárny strom, kde rodič nie je väčší než potomkovia (min-halda). Ukladá sa do poľa: potomkovia indexu i sú 2i+1 a 2i+2.
h Hash table | Хеш-таблица | Hašovacia tabuľka
p The hash function turns a key into an index. A <b>collision</b> means two keys got the same index. Solutions: chaining (a list in each cell) or open addressing (find another free cell). Load factor α = n / m; when it is high, the table is enlarged. | Хеш-функция превращает ключ в индекс. <b>Коллизия</b> — два ключа получили один индекс. Решения: цепочки (список в ячейке) или открытая адресация (ищем свободную ячейку). Коэффициент заполнения α = n / m; если он велик, таблицу увеличивают. | Hašovacia funkcia zmení kľúč na index. <b>Kolízia</b> znamená, že dva kľúče dostali rovnaký index. Riešenia: zreťazenie (zoznam v bunke) alebo otvorené adresovanie (hľadáme voľnú bunku). Faktor naplnenia α = n / m; keď je vysoký, tabuľka sa zväčší.
h Graphs | Графы | Grafy
l Adjacency matrix: O(V²) memory, edge test O(1). Adjacency list: O(V+E) memory, good for sparse graphs. | Матрица смежности: память O(V²), проверка ребра O(1). Списки смежности: память O(V+E), хороши для разреженных графов. | Matica susednosti: pamäť O(V²), test hrany O(1). Zoznam susedov: pamäť O(V+E), vhodný pre riedke grafy.
l BFS uses a queue and finds the shortest path by the number of edges. DFS uses a stack or recursion: cycles, topological order. Both take O(V+E). | BFS использует очередь и находит кратчайший путь по числу рёбер. DFS — стек или рекурсию: циклы, топологический порядок. Оба O(V+E). | BFS používa rad a nájde najkratšiu cestu podľa počtu hrán. DFS používa zásobník alebo rekurziu: cykly, topologické usporiadanie. Oba O(V+E).
l Dijkstra: shortest paths with non-negative weights. Kruskal and Prim: minimum spanning tree. | Дейкстра: кратчайшие пути при неотрицательных весах. Краскал и Прим: минимальное остовное дерево. | Dijkstra: najkratšie cesty pri nezáporných váhach. Kruskal a Prim: minimálna kostra.
T Binary search tree | Двоичное дерево поиска | Binárny vyhľadávací strom | Smaller keys are in the left subtree, larger ones in the right | Меньшие ключи в левом поддереве, большие в правом | Menšie kľúče sú v ľavom podstrome, väčšie v pravom
T AVL tree | AVL-дерево | AVL strom | BST where subtree heights differ by at most one | Дерево поиска, где высоты поддеревьев отличаются не более чем на 1 | Vyhľadávací strom, kde sa výšky podstromov líšia najviac o jeden
T Heap | Куча | Halda | Complete tree where every parent has priority over its children | Полное дерево, где каждый родитель приоритетнее своих детей | Úplný strom, kde má každý rodič prednosť pred potomkami
T Hash table | Хеш-таблица | Hašovacia tabuľka | Computes the position of an element from its key | Вычисляет место элемента по его ключу | Vypočíta polohu prvku z jeho kľúča
T Collision | Коллизия | Kolízia | Two different keys get the same index | Два разных ключа получают один индекс | Dva rôzne kľúče dostanú rovnaký index
T Load factor | Коэффициент заполнения | Faktor naplnenia | Number of stored elements divided by the number of cells | Число элементов, делённое на число ячеек | Počet uložených prvkov delený počtom buniek
T Linked list | Связный список | Spájaný zoznam | Nodes connected by pointers, without direct access by index | Узлы, связанные указателями, без прямого доступа по индексу | Uzly spojené ukazovateľmi bez priameho prístupu cez index
T Adjacency list | Список смежности | Zoznam susedov | Each vertex keeps a list of its neighbours | Каждая вершина хранит список соседей | Každý vrchol má zoznam svojich susedov
T BFS | Обход в ширину (BFS) | Prehľadávanie do šírky (BFS) | Visits vertices by distance from the start and uses a queue | Обходит вершины по удалённости от начала, использует очередь | Navštevuje vrcholy podľa vzdialenosti od začiatku, používa rad
T DFS | Обход в глубину (DFS) | Prehľadávanie do hĺbky (DFS) | Goes as deep as possible before it returns, uses a stack | Идёт как можно глубже, затем возвращается, использует стек | Ide čo najhlbšie a potom sa vracia, používa zásobník
T B-tree | B-дерево | B-strom | Balanced tree with many keys in a node, used for database indexes | Сбалансированное дерево со многими ключами в узле, для индексов БД | Vyvážený strom s mnohými kľúčmi v uzle, používa sa na indexy v databázach
+ An inorder traversal of a BST gives the keys in sorted order. | Обход inorder дерева поиска выдаёт ключи по порядку. | Prechod inorder cez BST dá kľúče v utriedenom poradí.
+ An array gives access to an element by index in O(1). | Массив даёт доступ по индексу за O(1). | Pole umožňuje prístup k prvku cez index v O(1).
+ BFS finds the shortest path in an unweighted graph. | BFS находит кратчайший путь в невзвешенном графе. | BFS nájde najkratšiu cestu v neohodnotenom grafe.
+ A tree keeps the keys ordered, a hash table does not. | Дерево хранит ключи упорядоченно, хеш-таблица — нет. | Strom udržiava kľúče usporiadané, hašovacia tabuľka nie.
+ The minimum of a min-heap is in the root. | Минимум в min-heap находится в корне. | Minimum min-haldy je v koreni.
+ Building a heap from an array takes O(n). | Построение кучи из массива занимает O(n). | Vytvorenie haldy z poľa trvá O(n).
- Searching a BST always takes O(log n). | Поиск в BST всегда занимает O(log n). | Hľadanie v BST vždy trvá O(log n).
> In an unbalanced tree it can be O(n). | В несбалансированном дереве может быть O(n). | V nevyváženom strome to môže byť O(n).
- A heap stored in an array is always a sorted array. | Куча в массиве — всегда отсортированный массив. | Halda uložená v poli je vždy utriedené pole.
> Only the parent–child relation is guaranteed. | Гарантируется только отношение родитель–потомок. | Zaručený je iba vzťah rodič–potomok.
- A good hash function removes all collisions. | Хорошая хеш-функция исключает любые коллизии. | Dobrá hašovacia funkcia odstráni všetky kolízie.
> With more keys than cells they are unavoidable. | Если ключей больше, чем ячеек, они неизбежны. | Ak je kľúčov viac než buniek, sú nevyhnutné.
- Dijkstra's algorithm works correctly with negative edges. | Алгоритм Дейкстры верно работает с отрицательными рёбрами. | Dijkstrov algoritmus funguje správne so zápornými hranami.
> Use Bellman–Ford for negative weights. | Для отрицательных весов нужен Беллман–Форд. | Pri záporných váhach použite Bellman–Fordov algoritmus.
- An adjacency matrix saves memory for sparse graphs. | Матрица смежности экономит память для разреженных графов. | Matica susednosti šetrí pamäť pri riedkych grafoch.
> It always takes O(V²); a list is better. | Она всегда занимает O(V²), лучше списки. | Vždy zaberá O(V²); lepší je zoznam susedov.
- The k-th element of a linked list is reached in O(1). | К k-му элементу связного списка обращаются за O(1). | K-ty prvok spájaného zoznamu získame v O(1).
> You must go through the nodes: O(n). | Нужно пройти по узлам: O(n). | Treba prejsť uzly: O(n).
?2 You need fast search and also a list of all keys between 100 and 200. What do you choose? | Нужен быстрый поиск и вывод всех ключей от 100 до 200. Что выбрать? | Potrebujete rýchle hľadanie aj výpis všetkých kľúčov od 100 do 200. Čo zvolíte?
* Balanced search tree | Сбалансированное дерево поиска | Vyvážený vyhľadávací strom
x Hash table | Хеш-таблицу | Hašovaciu tabuľku
x Stack | Стек | Zásobník
x Unsorted array | Неотсортированный массив | Neutriedené pole
> A tree keeps order, so range queries take O(log n + k). | Дерево хранит порядок, запрос диапазона — O(log n + k). | Strom udržiava poradie, rozsahový dopyt trvá O(log n + k).
`);

topic('d4', 'ER model and normalisation | ER-модель и нормализация | Entitno-relačný model a normalizácia', String.raw`
h ER model | ER-модель | ER model
d er
p <b>Entity</b>: a thing we record (Student). <b>Attribute</b>: its property. <b>Relationship</b>: a link between entities with cardinality 1:1, 1:N or M:N. A <b>weak entity</b> cannot be identified without its owner (an order line without an order). | <b>Сущность</b>: то, о чём храним данные (студент). <b>Атрибут</b>: её свойство. <b>Связь</b>: отношение между сущностями с кардинальностью 1:1, 1:N или M:N. <b>Слабую сущность</b> нельзя определить без владельца (строка заказа без заказа). | <b>Entita</b>: to, o čom evidujeme údaje (študent). <b>Atribút</b>: jej vlastnosť. <b>Vzťah</b>: spojenie entít s kardinalitou 1:1, 1:N alebo M:N. <b>Slabú entitu</b> nemožno určiť bez vlastníka (položka bez objednávky).
h From model to tables | Из модели в таблицы | Z modelu do tabuliek
l Each entity becomes a table. | Каждая сущность становится таблицей. | Každá entita sa stane tabuľkou.
l 1:N — the foreign key goes to the table on the N side. | 1:N — внешний ключ добавляют в таблицу на стороне N. | 1:N — cudzí kľúč ide do tabuľky na strane N.
l M:N — a new table with two foreign keys. | M:N — новая таблица с двумя внешними ключами. | M:N — nová tabuľka s dvoma cudzími kľúčmi.
l 1:1 — a foreign key with UNIQUE in one of the tables. | 1:1 — внешний ключ с UNIQUE в одной из таблиц. | 1:1 — cudzí kľúč s UNIQUE v jednej z tabuliek.
h Functional dependency and keys | Функциональная зависимость и ключи | Funkčná závislosť a kľúče
p X → Y means that rows with the same X always have the same Y. <b>Superkey</b> determines all attributes; <b>candidate key</b> is a minimal superkey; the <b>primary key</b> is the chosen candidate key. The closure X⁺ is the set of everything that X determines. | X → Y значит, что у строк с одинаковым X всегда одинаковый Y. <b>Суперключ</b> определяет все атрибуты; <b>потенциальный ключ</b> — минимальный суперключ; <b>первичный</b> — выбранный потенциальный. Замыкание X⁺ — всё, что определяет X. | X → Y znamená, že riadky s rovnakým X majú vždy rovnaké Y. <b>Superkľúč</b> určuje všetky atribúty; <b>kandidátny kľúč</b> je minimálny superkľúč; <b>primárny</b> je vybraný kandidátny. Uzáver X⁺ je množina všetkého, čo X určuje.
h Normal forms | Нормальные формы | Normálne formy
th Form ; Condition ; Removes | Форма ; Условие ; Что убирает | Forma ; Podmienka ; Odstraňuje
tr 1NF ; atomic values ; lists in a cell | 1НФ ; атомарные значения ; списки в ячейке | 1NF ; atomické hodnoty ; zoznamy v bunke
tr 2NF ; 1NF and no partial dependence on the key ; dependence on part of a composite key | 2НФ ; 1НФ и нет частичной зависимости от ключа ; зависимость от части составного ключа | 2NF ; 1NF a žiadna čiastočná závislosť od kľúča ; závislosť od časti zloženého kľúča
tr 3NF ; 2NF and no transitive dependence ; key → A → B | 3НФ ; 2НФ и нет транзитивной зависимости ; ключ → A → B | 3NF ; 2NF a žiadna tranzitívna závislosť ; kľúč → A → B
tr BCNF ; every determinant is a superkey ; remaining anomalies | НФБК ; каждый детерминант — суперключ ; оставшиеся аномалии | BCNF ; každý determinant je superkľúč ; zvyšné anomálie
h Example: orders to 3NF | Пример: заказы в 3НФ | Príklad: objednávky do 3NF
c Orders(order_id, product_id, date, customer_id, customer_city, product_name, qty)
c 
c product_id → product_name             partial   → 2NF
c order_id → date, customer_id          partial   → 2NF
c customer_id → customer_city           transitive → 3NF
c 
c Customers(customer_id, city)
c Orders(order_id, date, customer_id)
c Products(product_id, name)
c OrderItems(order_id, product_id, qty)
p Without normalisation there are three anomalies: insertion, update and deletion. | Без нормализации возникают три аномалии: вставки, обновления и удаления. | Bez normalizácie vznikajú tri anomálie: vkladania, aktualizácie a mazania.
T Primary key | Первичный ключ | Primárny kľúč | Chosen attribute or group that uniquely identifies a row | Выбранный атрибут или группа, однозначно определяющая строку | Vybraný atribút alebo skupina, ktorá jednoznačne určuje riadok
T Foreign key | Внешний ключ | Cudzí kľúč | Refers to a key of another table | Ссылается на ключ другой таблицы | Odkazuje na kľúč inej tabuľky
T Candidate key | Потенциальный ключ | Kandidátny kľúč | Minimal set of attributes that identifies a row | Минимальный набор атрибутов, определяющий строку | Minimálna množina atribútov, ktorá určuje riadok
T Weak entity | Слабая сущность | Slabá entita | Cannot be identified without its owner entity | Не может быть определена без сущности-владельца | Nedá sa identifikovať bez vlastníckej entity
T Functional dependency | Функциональная зависимость | Funkčná závislosť | The value of one attribute set determines the value of another | Значение одного набора атрибутов определяет значение другого | Hodnota jednej množiny atribútov určuje hodnotu druhej
T Partial dependency | Частичная зависимость | Čiastočná závislosť | A non-key attribute depends on only part of a composite key | Неключевой атрибут зависит лишь от части составного ключа | Nekľúčový atribút závisí iba od časti zloženého kľúča
T Transitive dependency | Транзитивная зависимость | Tranzitívna závislosť | A non-key attribute depends on the key through another non-key attribute | Неключевой атрибут зависит от ключа через другой неключевой | Nekľúčový atribút závisí od kľúča cez iný nekľúčový atribút
T Cardinality | Кардинальность | Kardinalita | How many instances of one entity can be linked to another | Сколько экземпляров одной сущности связано с другой | Koľko inštancií jednej entity môže súvisieť s druhou
T Referential integrity | Ссылочная целостность | Referenčná integrita | A foreign key points to an existing row or is NULL | Внешний ключ указывает на существующую строку или равен NULL | Cudzí kľúč odkazuje na existujúci riadok alebo je NULL
T Update anomaly | Аномалия обновления | Anomália aktualizácie | One fact stored many times must be changed in all rows | Один факт хранится многократно и его надо менять во всех строках | Jeden fakt je uložený viackrát a treba ho zmeniť vo všetkých riadkoch
+ An M:N relationship is implemented by a separate table. | Связь M:N реализуют отдельной таблицей. | Vzťah M:N sa realizuje samostatnou tabuľkou.
+ In a 1:N relationship the foreign key is on the N side. | В связи 1:N внешний ключ стоит на стороне N. | Vo vzťahu 1:N je cudzí kľúč na strane N.
+ A 1NF table whose only candidate key is a single attribute is automatically in 2NF. | Таблица в 1НФ с единственным ключом из одного атрибута автоматически в 2НФ. | Tabuľka v 1NF, ktorej jediný kandidátny kľúč má jeden atribút, je automaticky v 2NF.
+ Every relation in BCNF is also in 3NF. | Каждое отношение в НФБК находится и в 3НФ. | Každá relácia v BCNF je aj v 3NF.
+ A table can have several candidate keys. | У таблицы может быть несколько потенциальных ключей. | Tabuľka môže mať viac kandidátnych kľúčov.
+ A primary key cannot contain NULL. | Первичный ключ не может содержать NULL. | Primárny kľúč nemôže obsahovať NULL.
- A foreign key must always be unique in its table. | Внешний ключ всегда должен быть уникальным в своей таблице. | Cudzí kľúč musí byť vo svojej tabuľke vždy jedinečný.
> Many rows can refer to the same parent (1:N). | Многие строки могут ссылаться на одного родителя (1:N). | Na toho istého rodiča môže odkazovať viac riadkov (1:N).
- 3NF removes partial dependencies, 2NF removes transitive ones. | 3НФ убирает частичные зависимости, а 2НФ — транзитивные. | 3NF odstraňuje čiastočné závislosti a 2NF tranzitívne.
> It is the other way round. | Наоборот. | Je to naopak.
- Every superkey is a candidate key. | Каждый суперключ является потенциальным. | Každý superkľúč je kandidátny kľúč.
> A candidate key must be minimal. | Потенциальный ключ должен быть минимальным. | Kandidátny kľúč musí byť minimálny.
- Normalisation always makes reading queries faster. | Нормализация всегда ускоряет чтение. | Normalizácia vždy zrýchli čítanie.
> It needs more JOINs; its aim is to remove redundancy. | Требуется больше JOIN; цель — убрать избыточность. | Vyžaduje viac JOIN; cieľom je odstrániť redundanciu.
- An M:N relationship can be stored with one foreign key in one of the two tables. | Связь M:N можно хранить одним внешним ключом в одной из двух таблиц. | Vzťah M:N možno uložiť jedným cudzím kľúčom v jednej z dvoch tabuliek.
> That gives only 1:N; M:N needs a linking table. | Так получится только 1:N; для M:N нужна связующая таблица. | Tak vznikne iba 1:N; M:N potrebuje väzobnú tabuľku.
- A cell with the list "red, blue, green" meets 1NF. | Ячейка со списком «красный, синий, зелёный» удовлетворяет 1НФ. | Bunka so zoznamom „červená, modrá, zelená“ spĺňa 1NF.
> 1NF requires atomic values. | 1НФ требует атомарных значений. | 1NF vyžaduje atomické hodnoty.
% Which kind of relationship is it usually? | Какая это обычно связь? | Aký je to zvyčajne vzťah?
= a | 1:1
= b | 1:N
= c | M:N
@ a | Country — current capital | Страна — действующая столица | Krajina — súčasné hlavné mesto
@ a | Person — valid ID card | Человек — действующее удостоверение | Osoba — platný občiansky preukaz
@ b | Customer — orders | Клиент — заказы | Zákazník — objednávky
@ b | Building — rooms | Здание — комнаты | Budova — miestnosti
@ b | Invoice — invoice lines | Счёт — строки счёта | Faktúra — položky faktúry
@ c | Student — courses | Студент — курсы | Študent — predmety
@ c | Actor — films | Актёр — фильмы | Herec — filmy
@ c | Book — authors | Книга — авторы | Kniha — autori
`);

topic('d5', 'SQL | SQL | Základy jazyka SQL', String.raw`
h Statement groups | Группы команд | Skupiny príkazov
l <b>DDL</b> (structure): CREATE, ALTER, DROP. <b>DML</b> (data): SELECT, INSERT, UPDATE, DELETE. <b>DCL</b> (rights): GRANT, REVOKE. <b>TCL</b> (transactions): COMMIT, ROLLBACK. | <b>DDL</b> (структура): CREATE, ALTER, DROP. <b>DML</b> (данные): SELECT, INSERT, UPDATE, DELETE. <b>DCL</b> (права): GRANT, REVOKE. <b>TCL</b> (транзакции): COMMIT, ROLLBACK. | <b>DDL</b> (štruktúra): CREATE, ALTER, DROP. <b>DML</b> (údaje): SELECT, INSERT, UPDATE, DELETE. <b>DCL</b> (práva): GRANT, REVOKE. <b>TCL</b> (transakcie): COMMIT, ROLLBACK.
h Order of evaluation | Порядок выполнения | Poradie vyhodnotenia
c FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
p That is why WHERE cannot contain an aggregate (groups do not exist yet) and HAVING can. | Поэтому в WHERE нельзя писать агрегаты (групп ещё нет), а в HAVING можно. | Preto WHERE nemôže obsahovať agregáciu (skupiny ešte neexistujú) a HAVING môže.
h JOIN | JOIN | JOIN
d joins
l <b>INNER</b>: only matching pairs. <b>LEFT</b>: all rows from the left table, NULL where there is no match. <b>FULL</b>: all rows of both. <b>CROSS</b>: every combination, m × n rows. | <b>INNER</b>: только совпавшие пары. <b>LEFT</b>: все строки левой таблицы, NULL где нет пары. <b>FULL</b>: все строки обеих. <b>CROSS</b>: все сочетания, m × n строк. | <b>INNER</b>: iba zhodné páry. <b>LEFT</b>: všetky riadky ľavej tabuľky, NULL kde niet zhody. <b>FULL</b>: všetky riadky oboch. <b>CROSS</b>: všetky kombinácie, m × n riadkov.
h Example: students above their group's average | Пример: студенты выше среднего по своей группе | Príklad: študenti nad priemerom svojej skupiny
c SELECT s.name
c FROM students s
c WHERE s.score > (SELECT AVG(x.score)
c                  FROM students x
c                  WHERE x.grp = s.grp);
p This is a <b>correlated subquery</b>: the inner query uses a value from the outer row. | Это <b>коррелированный подзапрос</b>: внутренний запрос использует значение внешней строки. | Je to <b>korelovaný poddopyt</b>: vnútorný dopyt používa hodnotu z vonkajšieho riadka.
h NULL | NULL | NULL
l NULL means unknown. Any comparison with it (= NULL, <> 5) is UNKNOWN and the row is not returned. Use IS NULL. | NULL — «неизвестно». Любое сравнение с ним (= NULL, <> 5) даёт UNKNOWN, строка не попадает в результат. Используйте IS NULL. | NULL znamená neznáme. Každé porovnanie s ním (= NULL, <> 5) dá UNKNOWN a riadok sa nevráti. Použite IS NULL.
l COUNT(*) counts rows, COUNT(col), SUM and AVG skip NULL. | COUNT(*) считает строки, COUNT(col), SUM и AVG пропускают NULL. | COUNT(*) počíta riadky, COUNT(col), SUM a AVG NULL preskočia.
l x NOT IN (…, NULL) is never true; NOT EXISTS is safer. | x NOT IN (…, NULL) никогда не истинно; надёжнее NOT EXISTS. | x NOT IN (…, NULL) nie je nikdy pravda; bezpečnejšie je NOT EXISTS.
T WHERE | = | = | Filters rows before grouping | Отбирает строки до группировки | Filtruje riadky pred zoskupením
T HAVING | = | = | Filters whole groups after grouping | Отбирает целые группы после группировки | Filtruje celé skupiny po zoskupení
T GROUP BY | = | = | Joins rows with equal values into groups for aggregates | Объединяет строки с равными значениями в группы для агрегатов | Spája riadky s rovnakými hodnotami do skupín pre agregácie
T INNER JOIN | = | = | Returns only pairs of rows that satisfy the condition | Возвращает только пары строк, удовлетворяющие условию | Vráti iba dvojice riadkov, ktoré spĺňajú podmienku
T LEFT JOIN | = | = | Returns all rows of the left table, with NULL where nothing matches | Возвращает все строки левой таблицы, NULL там, где пары нет | Vráti všetky riadky ľavej tabuľky, NULL tam, kde niet zhody
T CROSS JOIN | = | = | Returns every combination of rows from both tables | Возвращает все сочетания строк двух таблиц | Vráti všetky kombinácie riadkov oboch tabuliek
T DISTINCT | = | = | Removes duplicate rows from the result | Убирает повторяющиеся строки результата | Odstráni duplicitné riadky z výsledku
T View | Представление (VIEW) | Pohľad (VIEW) | Stored query that is used like a table | Сохранённый запрос, который используют как таблицу | Uložený dopyt, ktorý sa používa ako tabuľka
T Index | Индекс | Index | Extra structure that speeds up search but slows down writes | Дополнительная структура: ускоряет поиск, замедляет запись | Pomocná štruktúra, ktorá zrýchli hľadanie, ale spomalí zápis
T Correlated subquery | Коррелированный подзапрос | Korelovaný poddopyt | Inner query that uses values from the outer row | Внутренний запрос, использующий значения внешней строки | Vnútorný dopyt, ktorý používa hodnoty z vonkajšieho riadka
T UNION ALL | = | = | Joins two results and keeps duplicates | Объединяет два результата, сохраняя повторы | Spojí dva výsledky a ponechá duplicity
+ COUNT(*) also counts rows with NULL values. | COUNT(*) считает и строки со значениями NULL. | COUNT(*) počíta aj riadky s hodnotami NULL.
+ AVG ignores NULL values. | AVG игнорирует значения NULL. | AVG ignoruje hodnoty NULL.
+ HAVING can use aggregate functions. | В HAVING можно использовать агрегатные функции. | V HAVING možno použiť agregačné funkcie.
+ UNION removes duplicates and UNION ALL keeps them. | UNION убирает повторы, UNION ALL оставляет. | UNION odstraňuje duplicity, UNION ALL ich ponechá.
+ Without ORDER BY the order of rows is not guaranteed. | Без ORDER BY порядок строк не гарантирован. | Bez ORDER BY nie je poradie riadkov zaručené.
+ WHERE is evaluated before GROUP BY. | WHERE вычисляется раньше GROUP BY. | WHERE sa vyhodnotí pred GROUP BY.
- The condition score = NULL finds rows without a score. | Условие score = NULL находит строки без оценки. | Podmienka score = NULL nájde riadky bez hodnotenia.
> The result is UNKNOWN; write score IS NULL. | Результат — UNKNOWN; пишите score IS NULL. | Výsledok je UNKNOWN; píšte score IS NULL.
- WHERE AVG(score) > 80 is a valid condition. | WHERE AVG(score) > 80 — допустимое условие. | WHERE AVG(score) > 80 je platná podmienka.
> Aggregates belong to HAVING or a subquery. | Агрегаты пишут в HAVING или подзапросе. | Agregácie patria do HAVING alebo poddopytu.
- LEFT JOIN returns only rows that have a match. | LEFT JOIN возвращает только строки, имеющие пару. | LEFT JOIN vráti iba riadky so zhodou.
> That is INNER JOIN. | Это INNER JOIN. | To je INNER JOIN.
- DELETE without WHERE deletes the table itself. | DELETE без WHERE удаляет саму таблицу. | DELETE bez WHERE odstráni samotnú tabuľku.
> It deletes all rows; the table stays. DROP removes it. | Удаляются все строки, таблица остаётся. Её удаляет DROP. | Zmaže všetky riadky, tabuľka zostane. Odstráni ju DROP.
- SUM returns NULL whenever at least one value is NULL. | SUM возвращает NULL, если хотя бы одно значение NULL. | SUM vráti NULL, ak je aspoň jedna hodnota NULL.
> NULL is skipped; the result is NULL only when there is no value at all. | NULL пропускается; результат NULL только если значений нет совсем. | NULL sa preskočí; výsledok je NULL, iba ak niet žiadnej hodnoty.
- An index speeds up every operation, including INSERT. | Индекс ускоряет любую операцию, в том числе INSERT. | Index zrýchli každú operáciu vrátane INSERT.
> Writes are slower because the index must be updated. | Запись медленнее: индекс надо обновлять. | Zápis je pomalší, lebo index treba aktualizovať.
?2 Which query returns customers without any order? | Какой запрос вернёт клиентов без заказов? | Ktorý dopyt vráti zákazníkov bez objednávky?
* SELECT c.* FROM customers c LEFT JOIN orders o ON o.cid = c.id WHERE o.id IS NULL
x SELECT c.* FROM customers c INNER JOIN orders o ON o.cid = c.id WHERE o.id IS NULL
x SELECT c.* FROM customers c LEFT JOIN orders o ON o.cid = c.id WHERE o.id = NULL
x SELECT c.* FROM customers c CROSS JOIN orders o WHERE o.cid = c.id
> LEFT JOIN fills NULL for customers without a match, and IS NULL keeps just them. | LEFT JOIN ставит NULL клиентам без пары, а IS NULL оставляет только их. | LEFT JOIN doplní NULL zákazníkom bez zhody a IS NULL nechá iba ich.
% Statement group: | Группа команд: | Skupina príkazov:
= a | DDL
= b | DML
= c | DCL
= d | TCL
@ a | CREATE TABLE
@ a | ALTER TABLE
@ a | DROP TABLE
@ b | INSERT
@ b | UPDATE
@ b | DELETE
@ c | GRANT
@ c | REVOKE
@ d | COMMIT
@ d | ROLLBACK
`);

topic('d6', 'Transactions and ACID | Транзакции и ACID | Transakcie a ACID', String.raw`
h ACID | ACID | ACID
p A transaction is a group of operations that is carried out as one unit. Classic example: money leaves one account and arrives at another, both or neither. | Транзакция — группа операций, выполняемая как одно целое. Классика: деньги ушли с одного счёта и пришли на другой — либо оба действия, либо ни одного. | Transakcia je skupina operácií vykonaná ako celok. Klasika: peniaze odídu z jedného účtu a prídu na druhý – buď oboje, alebo nič.
l <b>Atomicity</b>: all or nothing (undo log). | <b>Атомарность</b>: всё или ничего (журнал undo). | <b>Atomickosť</b>: všetko alebo nič (undo log).
l <b>Consistency</b>: the database moves from one valid state to another. | <b>Согласованность</b>: БД переходит из одного корректного состояния в другое. | <b>Konzistencia</b>: databáza prejde z jedného platného stavu do druhého.
l <b>Isolation</b>: parallel transactions do not disturb each other. | <b>Изолированность</b>: параллельные транзакции не мешают друг другу. | <b>Izolácia</b>: súbežné transakcie sa navzájom neovplyvňujú.
l <b>Durability</b>: after COMMIT the change survives a crash (write-ahead log). | <b>Долговечность</b>: после COMMIT изменения переживут сбой (журнал WAL). | <b>Trvalosť</b>: po COMMIT zmena prežije výpadok (write-ahead log).
d txstates
h Anomalies and isolation levels | Аномалии и уровни изоляции | Anomálie a úrovne izolácie
l <b>Dirty read</b>: reading data that another transaction has not committed. | <b>Грязное чтение</b>: чтение незафиксированных данных другой транзакции. | <b>Dirty read</b>: čítanie nepotvrdených údajov inej transakcie.
l <b>Non-repeatable read</b>: the same row read twice has a different value. | <b>Неповторяемое чтение</b>: одна строка при втором чтении имеет другое значение. | <b>Neopakovateľné čítanie</b>: ten istý riadok má pri druhom čítaní inú hodnotu.
l <b>Phantom</b>: the same condition returns new rows the second time. | <b>Фантом</b>: то же условие во второй раз возвращает новые строки. | <b>Fantóm</b>: tá istá podmienka vráti druhýkrát nové riadky.
l <b>Lost update</b>: two transactions read a value and the later write overwrites the first. | <b>Потерянное обновление</b>: две транзакции прочли значение, и поздняя запись затёрла первую. | <b>Stratená aktualizácia</b>: dve transakcie prečítajú hodnotu a neskorší zápis prepíše prvý.
th Level (SQL standard) ; Dirty ; Non-repeatable ; Phantom | Уровень (стандарт SQL) ; Грязное ; Неповторяемое ; Фантом | Úroveň (štandard SQL) ; Dirty ; Neopakovateľné ; Fantóm
tr READ UNCOMMITTED ; possible ; possible ; possible | READ UNCOMMITTED ; возможно ; возможно ; возможно | READ UNCOMMITTED ; možné ; možné ; možné
tr READ COMMITTED ; no ; possible ; possible | READ COMMITTED ; нет ; возможно ; возможно | READ COMMITTED ; nie ; možné ; možné
tr REPEATABLE READ ; no ; no ; possible | REPEATABLE READ ; нет ; нет ; возможно | REPEATABLE READ ; nie ; nie ; možné
tr SERIALIZABLE ; no ; no ; no | SERIALIZABLE ; нет ; нет ; нет | SERIALIZABLE ; nie ; nie ; nie
h Locks and deadlock | Блокировки и взаимоблокировка | Zámky a uviaznutie
p A shared lock (S) allows others to read, an exclusive lock (X) allows nobody else. <b>Two-phase locking (2PL)</b>: first only acquire locks, then only release; it guarantees serialisability but not freedom from deadlock. | Разделяемая блокировка (S) разрешает другим читать, исключительная (X) — никому. <b>Двухфазная блокировка (2PL)</b>: сначала только берём блокировки, потом только отпускаем; гарантирует сериализуемость, но не защищает от deadlock. | Zdieľaný zámok (S) dovolí ostatným čítať, výlučný (X) nedovolí nikomu. <b>Dvojfázové zamykanie (2PL)</b>: najprv iba získavame, potom iba uvoľňujeme zámky; zaručuje serializovateľnosť, nie však ochranu pred uviaznutím.
c T1: lock A        T2: lock B
c T1: wants B …     T2: wants A …     → deadlock
l Solutions: lock in a fixed order, a timeout, or detect a cycle and roll one transaction back. | Решения: фиксированный порядок блокировок, тайм-аут или поиск цикла и откат одной транзакции. | Riešenia: pevné poradie zamykania, časový limit alebo nájdenie cyklu a zrušenie jednej transakcie.
p A schedule is <b>conflict-serialisable</b> if its precedence graph has no cycle. Two operations conflict when they belong to different transactions, use the same item and at least one is a write. | Расписание <b>конфликтно-сериализуемо</b>, если в графе предшествования нет цикла. Операции конфликтуют, если они из разных транзакций, над одним элементом и хотя бы одна — запись. | Rozvrh je <b>konfliktne serializovateľný</b>, ak jeho precedenčný graf nemá cyklus. Operácie sú v konflikte, ak patria rôznym transakciám, pracujú s tým istým prvkom a aspoň jedna je zápis.
T Atomicity | Атомарность | Atomickosť | All operations are carried out, or none | Выполняются все операции или ни одной | Vykonajú sa všetky operácie alebo žiadna
T Consistency (ACID) | Согласованность (ACID) | Konzistencia (ACID) | The transaction keeps all integrity rules valid | Транзакция сохраняет все правила целостности | Transakcia zachová všetky integritné pravidlá
T Isolation | Изолированность | Izolácia | Parallel transactions behave as if they ran one after another | Параллельные транзакции ведут себя так, будто идут по очереди | Súbežné transakcie sa správajú, akoby bežali po sebe
T Durability | Долговечность | Trvalosť | A committed change survives a system failure | Зафиксированное изменение переживает сбой системы | Potvrdená zmena prežije zlyhanie systému
T Dirty read | Грязное чтение | Dirty read (špinavé čítanie) | Reading a value that has not been committed yet | Чтение ещё не зафиксированного значения | Čítanie hodnoty, ktorá ešte nebola potvrdená
T Non-repeatable read | Неповторяемое чтение | Neopakovateľné čítanie | A repeated read of one row returns a different value | Повторное чтение строки даёт другое значение | Opakované čítanie toho istého riadka vráti inú hodnotu
T Phantom read | Фантомное чтение | Fantómové čítanie | A repeated query with the same condition returns new rows | Повторный запрос с тем же условием возвращает новые строки | Opakovaný dopyt s tou istou podmienkou vráti nové riadky
T Lost update | Потерянное обновление | Stratená aktualizácia | One transaction overwrites the change made by another | Одна транзакция затирает изменение другой | Jedna transakcia prepíše zmenu druhej
T Deadlock | Взаимоблокировка | Uviaznutie (deadlock) | Transactions wait for each other in a cycle | Транзакции ждут друг друга по кругу | Transakcie na seba navzájom čakajú v cykle
T Two-phase locking | Двухфазная блокировка | Dvojfázové zamykanie | No lock may be acquired after the first one is released | После первого освобождения новые блокировки брать нельзя | Po uvoľnení prvého zámku sa už žiadny nesmie získať
T Write-ahead log | Журнал упреждающей записи (WAL) | Write-ahead log (WAL) | Changes are written to a log before they are written to the data files | Изменения пишут в журнал раньше, чем в файлы данных | Zmeny sa zapíšu do logu skôr než do dátových súborov
+ ROLLBACK cancels all changes of an unfinished transaction. | ROLLBACK отменяет все изменения незавершённой транзакции. | ROLLBACK zruší všetky zmeny nedokončenej transakcie.
+ READ COMMITTED prevents dirty reads. | READ COMMITTED не допускает грязного чтения. | READ COMMITTED zabraňuje dirty read.
+ By the SQL standard, phantoms are fully excluded only at SERIALIZABLE. | По стандарту SQL фантомы полностью исключены только на SERIALIZABLE. | Podľa štandardu SQL sú fantómy úplne vylúčené iba na SERIALIZABLE.
+ Two-phase locking can lead to a deadlock. | Двухфазная блокировка может привести к deadlock. | Dvojfázové zamykanie môže viesť k uviaznutiu.
+ Two shared locks on one item are compatible. | Две разделяемые блокировки одного элемента совместимы. | Dva zdieľané zámky na jednom prvku sú kompatibilné.
+ Locking items in the same order prevents deadlock. | Одинаковый порядок блокировок предотвращает deadlock. | Zamykanie v rovnakom poradí zabraňuje uviaznutiu.
- Durability means that transactions do not see each other. | Долговечность означает, что транзакции не видят друг друга. | Trvalosť znamená, že sa transakcie navzájom nevidia.
> That is isolation; durability is about surviving a crash. | Это изолированность; долговечность — о сохранности после сбоя. | To je izolácia; trvalosť znamená prežitie výpadku.
- A higher isolation level usually allows more parallel work. | Более высокий уровень изоляции обычно даёт больше параллелизма. | Vyššia úroveň izolácie zvyčajne umožní viac súbežnej práce.
> It is safer but limits concurrency. | Он безопаснее, но ограничивает параллельность. | Je bezpečnejšia, ale obmedzuje súbežnosť.
- Two reads of the same item are in conflict. | Два чтения одного элемента конфликтуют. | Dve čítania toho istého prvku sú v konflikte.
> At least one operation must be a write. | Хотя бы одна операция должна быть записью. | Aspoň jedna operácia musí byť zápis.
- A phantom is a changed value in a row already read. | Фантом — изменённое значение уже прочитанной строки. | Fantóm je zmenená hodnota v už prečítanom riadku.
> That is a non-repeatable read; a phantom is a new row. | Это неповторяемое чтение; фантом — новая строка. | To je neopakovateľné čítanie; fantóm je nový riadok.
- After COMMIT the transaction can be cancelled by ROLLBACK. | После COMMIT транзакцию можно отменить командой ROLLBACK. | Po COMMIT možno transakciu zrušiť príkazom ROLLBACK.
> COMMIT is final; a new correcting transaction is needed. | COMMIT окончателен, нужна новая исправляющая транзакция. | COMMIT je konečný; treba novú opravnú transakciu.
- An exclusive lock allows other transactions to read the item under a shared lock. | Исключительная блокировка позволяет другим читать элемент под разделяемой. | Výlučný zámok dovolí iným čítať prvok so zdieľaným zámkom.
> X is not compatible with S or X. | X несовместима ни с S, ни с X. | X nie je kompatibilný s S ani s X.
% What is it? | Что это? | O čo ide?
= a | Atomicity | Атомарность | Atomickosť
= c | Consistency | Согласованность | Konzistencia
= i | Isolation | Изолированность | Izolácia
= d | Durability | Долговечность | Trvalosť
@ a | The power fails in the middle of a transfer and the first part is undone | Свет пропал посреди перевода, и первая часть отменена | Výpadok prúdu uprostred prevodu a prvá časť sa zruší
@ a | One of five INSERTs fails and none is kept | Один из пяти INSERT не прошёл, и не сохранён ни один | Jeden z piatich INSERT zlyhá a nezostane žiadny
@ c | A transaction that would break a CHECK rule is rejected | Транзакция, нарушающая правило CHECK, отклонена | Transakcia, ktorá by porušila pravidlo CHECK, je zamietnutá
@ i | Two people book seats at once and neither sees the other's unfinished work | Двое бронируют места одновременно и не видят незавершённую работу друг друга | Dvaja naraz rezervujú miesta a nevidia nedokončenú prácu druhého
@ d | The server restarts and the confirmed order is still there | Сервер перезапустился, а подтверждённый заказ на месте | Server sa reštartuje a potvrdená objednávka tam stále je
`);

topic('d7', 'NoSQL databases | NoSQL базы данных | Nerelačné (NoSQL) databázy', String.raw`
h Why NoSQL | Зачем нужен NoSQL | Prečo NoSQL
p NoSQL databases give up part of the relational model (fixed schema, JOIN, sometimes full ACID) and gain horizontal scaling, a flexible schema or a model that suits a special task. | NoSQL-базы отказываются от части реляционной модели (жёсткая схема, JOIN, иногда полный ACID) и получают горизонтальное масштабирование, гибкую схему или модель под особую задачу. | NoSQL databázy sa vzdávajú časti relačného modelu (pevná schéma, JOIN, niekedy úplné ACID) a získavajú horizontálne škálovanie, pružnú schému alebo model pre osobitnú úlohu.
th Type ; Data ; Example ; Use | Тип ; Данные ; Пример ; Применение | Typ ; Údaje ; Príklad ; Použitie
tr Key–value ; key → value ; Redis ; cache, sessions | Ключ–значение ; ключ → значение ; Redis ; кэш, сессии | Kľúč–hodnota ; kľúč → hodnota ; Redis ; cache, relácie
tr Document ; JSON documents ; MongoDB ; catalogues, content | Документная ; документы JSON ; MongoDB ; каталоги, контент | Dokumentová ; dokumenty JSON ; MongoDB ; katalógy, obsah
tr Column-family ; rows with groups of columns ; Cassandra ; huge writes, logs | Колоночная ; строки с группами столбцов ; Cassandra ; огромные записи, логи | Stĺpcová ; riadky so skupinami stĺpcov ; Cassandra ; obrovské zápisy, logy
tr Graph ; nodes and edges ; Neo4j ; social networks, routes | Графовая ; узлы и рёбра ; Neo4j ; соцсети, маршруты | Grafová ; uzly a hrany ; Neo4j ; sociálne siete, trasy
c { "_id": 7, "name": "Eva", "phones": ["0901…", "0902…"], "address": { "city": "Bratislava" } }
h CAP theorem | Теорема CAP | CAP teoréma
d cap
p A distributed system cannot guarantee all three at once: <b>C</b>onsistency, <b>A</b>vailability and <b>P</b>artition tolerance. Networks do fail, so P is necessary, and the real choice during a partition is C or A. | Распределённая система не может гарантировать всё сразу: согласованность (<b>C</b>), доступность (<b>A</b>) и устойчивость к разделению сети (<b>P</b>). Сеть иногда рвётся, поэтому P обязательно, и при разделении выбирают C или A. | Distribuovaný systém nemôže zaručiť všetko naraz: konzistenciu (<b>C</b>), dostupnosť (<b>A</b>) a odolnosť voči rozdeleniu siete (<b>P</b>). Sieť občas zlyhá, preto je P nutné a pri rozdelení vyberáme C alebo A.
l <b>CP</b>: refuses to answer rather than return old data. <b>AP</b>: answers always, perhaps with old data. | <b>CP</b>: лучше откажет, чем вернёт старые данные. <b>AP</b>: отвечает всегда, возможно старыми данными. | <b>CP</b>: radšej odmietne, než by vrátil staré údaje. <b>AP</b>: odpovie vždy, možno starými údajmi.
h BASE, replication, sharding | BASE, репликация, шардинг | BASE, replikácia, sharding
p <b>BASE</b>: Basically Available, Soft state, Eventual consistency. Eventual consistency: if writes stop, all copies become the same after some time. | <b>BASE</b>: Basically Available, Soft state, Eventual consistency. Согласованность в конечном счёте: если записи прекратятся, все копии со временем станут одинаковыми. | <b>BASE</b>: Basically Available, Soft state, Eventual consistency. Prípadná konzistencia: ak zápisy prestanú, všetky kópie sa časom zhodujú.
l <b>Replication</b>: copies of the same data on more nodes (availability, reading). <b>Sharding</b>: different data on different nodes (volume, writing). | <b>Репликация</b>: копии одних данных на нескольких узлах (доступность, чтение). <b>Шардинг</b>: разные данные на разных узлах (объём, запись). | <b>Replikácia</b>: kópie tých istých údajov na viacerých uzloch (dostupnosť, čítanie). <b>Sharding</b>: rôzne údaje na rôznych uzloch (objem, zápis).
c Quorum: N copies, W confirm a write, R are read.  R + W > N  →  a read meets the latest write
h When to choose a document database | Когда выбрать документную БД | Kedy zvoliť dokumentovú databázu
l Choose it when the data is naturally nested, the structure differs or changes often, and a record is read as a whole. | Когда данные естественно вложены, структура разная или часто меняется, а запись читают целиком. | Keď sú údaje prirodzene vnorené, štruktúra je rôzna alebo sa často mení a záznam sa číta celý.
l Stay relational when there are many relationships, complex queries and strict transactions (bank, accounting). | Реляционная лучше, когда много связей, сложные запросы и строгие транзакции (банк, бухгалтерия). | Relačná je lepšia pri mnohých vzťahoch, zložitých dopytoch a prísnych transakciách (banka, účtovníctvo).
T Key–value store | Хранилище ключ–значение | Databáza typu kľúč–hodnota | Finds an opaque value by its key | Находит значение по ключу, не разбирая его содержимое | Nájde hodnotu podľa kľúča bez znalosti jej obsahu
T Document database | Документная БД | Dokumentová databáza | Stores nested JSON-like records with a flexible structure | Хранит вложенные записи вроде JSON с гибкой структурой | Ukladá vnorené záznamy podobné JSON s pružnou štruktúrou
T Graph database | Графовая БД | Grafová databáza | Stores nodes and edges and follows relationships quickly | Хранит узлы и рёбра, быстро проходит по связям | Ukladá uzly a hrany a rýchlo prechádza vzťahy
T Column-family database | Колоночная БД (column-family) | Stĺpcová databáza (column-family) | Rows contain groups of columns and are distributed by key | Строки содержат группы столбцов и распределены по ключу | Riadky obsahujú skupiny stĺpcov a sú rozdelené podľa kľúča
T CAP theorem | Теорема CAP | CAP teoréma | During a network partition you must choose consistency or availability | При разделении сети приходится выбирать согласованность или доступность | Pri rozdelení siete treba zvoliť konzistenciu alebo dostupnosť
T Eventual consistency | Согласованность в конечном счёте | Prípadná (eventuálna) konzistencia | Copies become equal some time after the last write | Копии становятся одинаковыми через некоторое время после последней записи | Kópie sa zhodujú až po určitom čase od posledného zápisu
T Sharding | Шардинг | Sharding (horizontálne delenie) | Splitting data into parts stored on different nodes | Деление данных на части, хранящиеся на разных узлах | Rozdelenie údajov na časti uložené na rôznych uzloch
T Replication | Репликация | Replikácia | Keeping copies of the same data on several nodes | Хранение копий одних данных на нескольких узлах | Udržiavanie kópií tých istých údajov na viacerých uzloch
T Quorum | Кворум | Kvórum | Minimum number of nodes that must confirm an operation | Минимальное число узлов, подтверждающих операцию | Minimálny počet uzlov, ktoré musia potvrdiť operáciu
T BASE | = | = | Approach that prefers availability and accepts temporary inconsistency | Подход: доступность важнее, временная несогласованность допустима | Prístup, ktorý uprednostní dostupnosť a pripúšťa dočasnú nekonzistenciu
+ Documents in one collection can have different fields. | Документы одной коллекции могут иметь разные поля. | Dokumenty v jednej kolekcii môžu mať rôzne polia.
+ With R + W > N, a read set always overlaps the latest write set. | При R + W > N набор чтения всегда пересекается с последней записью. | Pri R + W > N sa množina čítania vždy prekrýva s posledným zápisom.
+ Replication increases availability when a node fails. | Репликация повышает доступность при отказе узла. | Replikácia zvyšuje dostupnosť pri zlyhaní uzla.
+ During a network partition a CP system may refuse requests. | При разделении сети CP-система может отклонять запросы. | Pri rozdelení siete môže CP systém odmietať požiadavky.
+ Redis is a typical key–value store. | Redis — типичное хранилище ключ–значение. | Redis je typická databáza kľúč–hodnota.
+ A graph database suits queries such as "friends of friends". | Графовая БД подходит для запросов вроде «друзья друзей». | Grafová databáza sa hodí na dopyty typu „priatelia priateľov“.
- NoSQL means that SQL must never be used. | NoSQL означает, что SQL использовать нельзя. | NoSQL znamená, že SQL sa nesmie nikdy použiť.
> It is read as "not only SQL". | Расшифровывается как «not only SQL». | Vykladá sa ako „not only SQL“.
- Sharding stores the same complete data on every node. | Шардинг хранит на каждом узле полную копию данных. | Sharding ukladá na každý uzol tie isté úplné údaje.
> That is replication; a shard has only a part. | Это репликация, в шарде только часть. | To je replikácia; shard obsahuje iba časť.
- Eventual consistency guarantees that every read returns the latest value. | Согласованность в конечном счёте гарантирует, что любое чтение вернёт последнее значение. | Prípadná konzistencia zaručuje, že každé čítanie vráti najnovšiu hodnotu.
> For a while a read may return an old value. | Некоторое время чтение может вернуть старое значение. | Istý čas môže čítanie vrátiť starú hodnotu.
- C in CAP and C in ACID mean the same thing. | C в CAP и C в ACID означают одно и то же. | C v CAP a C v ACID znamená to isté.
> In CAP it is the same value on all nodes, in ACID it is valid integrity rules. | В CAP это одинаковое значение на всех узлах, в ACID — соблюдение правил целостности. | V CAP ide o rovnakú hodnotu na všetkých uzloch, v ACID o platnosť integritných pravidiel.
- A NoSQL database is the best choice for every new project. | NoSQL — лучший выбор для любого нового проекта. | NoSQL je najlepšou voľbou pre každý nový projekt.
> It depends on the data, queries and transactions. | Зависит от данных, запросов и транзакций. | Závisí od údajov, dopytov a transakcií.
- NoSQL databases can never support transactions. | NoSQL-базы не могут поддерживать транзакции. | NoSQL databázy nikdy nepodporujú transakcie.
> Some do; MongoDB has multi-document transactions. | Некоторые поддерживают; в MongoDB есть транзакции над многими документами. | Niektoré áno; MongoDB má transakcie nad viacerými dokumentmi.
% Which kind of database fits? | Какой тип базы подходит? | Aký typ databázy je vhodný?
= k | Key–value | Ключ–значение | Kľúč–hodnota
= d | Document | Документная | Dokumentová
= g | Graph | Графовая | Grafová
= c | Column-family | Колоночная | Stĺpcová
= r | Relational | Реляционная | Relačná
@ k | User sessions with expiry | Сессии пользователей со сроком жизни | Používateľské relácie s expiráciou
@ k | Cache of ready answers | Кэш готовых ответов | Cache hotových odpovedí
@ d | Product catalogue where each product has different properties | Каталог товаров с разными свойствами | Katalóg produktov s rôznymi vlastnosťami
@ d | Articles with nested comments read as a whole | Статьи с вложенными комментариями, читаемые целиком | Články s vnorenými komentármi čítané vcelku
@ g | Recommendations by friends of friends | Рекомендации через друзей друзей | Odporúčania cez priateľov priateľov
@ g | Finding a path in a network of relationships | Поиск пути в сети связей | Hľadanie cesty v sieti vzťahov
@ c | Billions of sensor measurements written by many nodes | Миллиарды измерений датчиков, запись на много узлов | Miliardy meraní senzorov zapisovaných na veľa uzlov
@ r | Accounting with strict transactions and many JOINs | Бухгалтерия со строгими транзакциями и множеством JOIN | Účtovníctvo s prísnymi transakciami a mnohými JOIN
`);
