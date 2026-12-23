topic('s1', 'Object-oriented programming | ООП | Objektovo-orientované programovanie', String.raw`
h Four principles | Четыре принципа | Štyri princípy
l <b>Encapsulation</b>: data and methods together, the inner state is hidden. | <b>Инкапсуляция</b>: данные и методы вместе, внутреннее состояние скрыто. | <b>Zapuzdrenie</b>: údaje a metódy spolu, vnútorný stav je skrytý.
l <b>Inheritance</b>: a subclass takes over and extends a parent class (is-a). | <b>Наследование</b>: подкласс перенимает и расширяет родителя (is-a). | <b>Dedenie</b>: podtrieda preberá a rozširuje rodičovskú triedu (is-a).
l <b>Polymorphism</b>: one call, different behaviour according to the real type of the object. | <b>Полиморфизм</b>: один вызов, разное поведение в зависимости от реального типа объекта. | <b>Polymorfizmus</b>: jedno volanie, rôzne správanie podľa skutočného typu objektu.
l <b>Abstraction</b>: only what is important for the user is shown. | <b>Абстракция</b>: наружу видно только важное. | <b>Abstrakcia</b>: navonok je viditeľné iba podstatné.
p A <b>class</b> is a template, an <b>object</b> is its instance with its own state. | <b>Класс</b> — шаблон, <b>объект</b> — его экземпляр с собственным состоянием. | <b>Trieda</b> je predpis, <b>objekt</b> je jej inštancia s vlastným stavom.
h Overriding and overloading | Переопределение и перегрузка | Prekonanie a preťaženie
c class Animal           { String say() { return "..."; } }
c class Dog extends Animal { @Override String say() { return "Woof"; } }
c 
c Animal a = new Dog();
c a.say();   // "Woof" – decided at run time by the real object
l <b>Overriding</b>: same signature in a subclass, chosen at run time (dynamic binding). | <b>Переопределение</b>: та же сигнатура в подклассе, выбор во время выполнения (динамическое связывание). | <b>Prekonanie (overriding)</b>: rovnaká signatúra v podtriede, výber počas behu (dynamická väzba).
l <b>Overloading</b>: same name, different parameters, chosen at compile time. | <b>Перегрузка</b>: одно имя, разные параметры, выбор при компиляции. | <b>Preťaženie (overloading)</b>: rovnaký názov, iné parametre, výber pri preklade.
l In Java, static methods and fields are not polymorphic: the declared type decides. | В Java статические методы и поля не полиморфны: решает объявленный тип. | V Jave statické metódy a atribúty nie sú polymorfné: rozhoduje deklarovaný typ.
h Interface and abstract class | Интерфейс и абстрактный класс | Rozhranie a abstraktná trieda
th Property ; Interface ; Abstract class | Свойство ; Интерфейс ; Абстрактный класс | Vlastnosť ; Rozhranie ; Abstraktná trieda
tr Meaning ; contract, "can do" ; common base, "is a" | Смысл ; контракт, «умеет» ; общая основа, «является» | Význam ; zmluva, „vie robiť“ ; spoločný základ, „je“
tr How many (Java) ; several ; only one | Сколько (Java) ; несколько ; только один | Koľko (Java) ; viac ; iba jedna
tr Instance fields ; no, only constants ; yes | Поля экземпляра ; нет, только константы ; да | Atribúty inštancie ; nie, iba konštanty ; áno
tr Constructor ; no ; yes | Конструктор ; нет ; да | Konštruktor ; nie ; áno
tr Method bodies ; default and static methods ; ordinary methods | Тела методов ; default и static ; обычные методы | Telá metód ; default a static ; bežné metódy
p <b>SOLID</b>: single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion. Prefer composition to inheritance when there is no true "is-a". | <b>SOLID</b>: единственная ответственность, открытость/закрытость, подстановка Лисков, разделение интерфейсов, инверсия зависимостей. Если нет настоящего «является», лучше композиция. | <b>SOLID</b>: jediná zodpovednosť, otvorenosť/uzavretosť, Liskovovej substitúcia, oddelenie rozhraní, inverzia závislostí. Ak neplatí skutočné „je“, uprednostnite kompozíciu.
T Class | Класс | Trieda | Template that defines the attributes and methods of objects | Шаблон, задающий атрибуты и методы объектов | Predpis, ktorý určuje atribúty a metódy objektov
T Object | Объект | Objekt | Particular instance with its own state and identity | Конкретный экземпляр со своим состоянием и идентичностью | Konkrétna inštancia s vlastným stavom a identitou
T Encapsulation | Инкапсуляция | Zapuzdrenie | Hiding the inner state behind methods | Сокрытие внутреннего состояния за методами | Skrytie vnútorného stavu za metódy
T Inheritance | Наследование | Dedenie | A class takes over attributes and methods of another class | Класс перенимает атрибуты и методы другого | Trieda preberá atribúty a metódy inej triedy
T Polymorphism | Полиморфизм | Polymorfizmus | The same call behaves differently for objects of different types | Один и тот же вызов по-разному работает для объектов разных типов | To isté volanie sa správa rôzne pre objekty rôznych typov
T Interface | Интерфейс | Rozhranie | Contract listing the operations that a class must provide | Контракт со списком операций, которые класс обязан предоставить | Zmluva s operáciami, ktoré musí trieda poskytnúť
T Abstract class | Абстрактный класс | Abstraktná trieda | Cannot be instantiated but can contain fields and finished methods | Нельзя создать экземпляр, но могут быть поля и готовые методы | Nedá sa z nej vytvoriť inštancia, ale môže mať atribúty a hotové metódy
T Overriding | Переопределение | Prekonanie (overriding) | A subclass gives a new body to an inherited method with the same signature | Подкласс даёт новое тело унаследованному методу с той же сигнатурой | Podtrieda dá zdedenej metóde s rovnakou signatúrou nové telo
T Overloading | Перегрузка | Preťaženie (overloading) | Several methods have the same name and different parameters | Несколько методов с одним именем и разными параметрами | Viac metód má rovnaký názov a rôzne parametre
T Composition | Композиция | Kompozícia | An object is built from other objects that it owns | Объект состоит из других объектов, которыми владеет | Objekt je zložený z iných objektov, ktoré vlastní
T Liskov substitution | Принцип подстановки Лисков | Liskovovej princíp substitúcie | A subclass object can replace a parent object without breaking the program | Объект подкласса может заменить родительский, не ломая программу | Objekt podtriedy môže nahradiť rodičovský bez poškodenia programu
+ In Java a class can implement several interfaces. | В Java класс может реализовать несколько интерфейсов. | V Jave môže trieda implementovať viac rozhraní.
+ An overridden method is chosen according to the real type of the object. | Переопределённый метод выбирается по реальному типу объекта. | Prekonaná metóda sa vyberá podľa skutočného typu objektu.
+ An abstract class can have a constructor. | У абстрактного класса может быть конструктор. | Abstraktná trieda môže mať konštruktor.
+ Two objects of one class can have different states. | Два объекта одного класса могут иметь разное состояние. | Dva objekty jednej triedy môžu mať rôzny stav.
+ A static attribute is shared by all objects of the class. | Статический атрибут общий для всех объектов класса. | Statický atribút je spoločný pre všetky objekty triedy.
+ A private attribute is not accessible directly from a subclass. | Приватный атрибут недоступен напрямую из подкласса. | Privátny atribút nie je priamo prístupný z podtriedy.
- An object of an abstract class can be created with new. | Объект абстрактного класса можно создать через new. | Objekt abstraktnej triedy možno vytvoriť cez new.
> Only a concrete subclass can be instantiated. | Создать можно только экземпляр конкретного подкласса. | Vytvoriť možno iba inštanciu konkrétnej podtriedy.
- Overloading is decided at run time by the type of the object. | Перегрузка выбирается во время выполнения по типу объекта. | Preťaženie sa rozhoduje počas behu podľa typu objektu.
> The compiler decides by the parameters; overriding is decided at run time. | Решает компилятор по параметрам; во время выполнения выбирается переопределение. | Rozhoduje prekladač podľa parametrov; počas behu sa rieši prekonanie.
- In Java a class can extend several classes. | В Java класс может наследовать несколько классов. | V Jave môže trieda dediť od viacerých tried.
> Only one class, but several interfaces. | Только один класс, но несколько интерфейсов. | Iba od jednej, no môže mať viac rozhraní.
- Inheritance is right whenever we want to reuse code. | Наследование уместно всегда, когда хочется переиспользовать код. | Dedenie je správne vždy, keď chceme znovu použiť kód.
> Only for "is-a"; otherwise use composition. | Только для «является», иначе композиция. | Iba pre vzťah „je“; inak použite kompozíciu.
- Encapsulation means that all attributes are public. | Инкапсуляция означает, что все атрибуты публичны. | Zapuzdrenie znamená, že všetky atribúty sú verejné.
> The state is hidden and accessed through methods. | Состояние скрыто, доступ идёт через методы. | Stav je skrytý a pristupuje sa k nemu cez metódy.
- A class and an object are the same thing. | Класс и объект — одно и то же. | Trieda a objekt sú to isté.
> A class is a template, an object is an instance. | Класс — шаблон, объект — экземпляр. | Trieda je predpis, objekt inštancia.
?2 Square extends Rectangle and setWidth also changes the height. Which principle can be broken? | Square наследует Rectangle, и setWidth меняет также высоту. Какой принцип может быть нарушен? | Square dedí od Rectangle a setWidth mení aj výšku. Ktorý princíp môže byť porušený?
* Liskov substitution | Подстановка Лисков | Liskovovej substitúcia
x Interface segregation | Разделение интерфейсов | Oddelenie rozhraní
x Dependency inversion | Инверсия зависимостей | Inverzia závislostí
x None of them | Никакой | Žiadny
> Code written for Rectangle expects the height to stay the same. | Код, написанный для Rectangle, ждёт, что высота не изменится. | Kód napísaný pre Rectangle očakáva, že výška sa nezmení.
`);

topic('s2', 'Procedural programming | Процедурное программирование | Procedurálne programovanie', String.raw`
h Basic building blocks | Основные конструкции | Základné konštrukcie
l <b>Sequence, branching, loop</b>: every algorithm can be written with these three. | <b>Последовательность, ветвление, цикл</b>: этих трёх хватает для любого алгоритма. | <b>Postupnosť, vetvenie, cyklus</b>: tieto tri stačia na každý algoritmus.
l <b>if / switch</b>: chooses one path. <b>while</b> checks before the body (0 or more runs), <b>do-while</b> after it (at least 1 run), <b>for</b> suits a known number of steps. | <b>if / switch</b>: выбирает путь. <b>while</b> проверяет до тела (0 и более раз), <b>do-while</b> после (минимум 1 раз), <b>for</b> удобен при известном числе шагов. | <b>if / switch</b>: vyberie cestu. <b>while</b> kontroluje pred telom (0 a viac krát), <b>do-while</b> po ňom (aspoň raz), <b>for</b> sa hodí pri známom počte krokov.
l <b>break</b> leaves the loop, <b>continue</b> goes to the next pass. | <b>break</b> выходит из цикла, <b>continue</b> переходит к следующему шагу. | <b>break</b> opustí cyklus, <b>continue</b> prejde na ďalší prechod.
h Procedures and parameters | Процедуры и параметры | Procedúry a parametre
p A function returns a value, a procedure only carries out an action. <b>By value</b>: a copy is passed, the original does not change. <b>By reference</b>: the procedure works with the original. C passes everything by value; a pointer lets you change the original. | Функция возвращает значение, процедура лишь выполняет действие. <b>По значению</b>: передаётся копия, оригинал не меняется. <b>По ссылке</b>: процедура работает с оригиналом. C всё передаёт по значению; изменить оригинал позволяет указатель. | Funkcia vráti hodnotu, procedúra iba vykoná činnosť. <b>Hodnotou</b>: odovzdá sa kópia, originál sa nezmení. <b>Odkazom</b>: procedúra pracuje s originálom. C odovzdáva všetko hodnotou; originál zmeníme cez ukazovateľ.
h Recursion | Рекурсия | Rekurzia
d recursion
p Recursion needs a <b>base case</b> and a step that approaches it. Each call has a frame on the stack, so depth n takes O(n) memory, and recursion without an end causes a stack overflow. | Рекурсии нужны <b>базовый случай</b> и шаг, который к нему приближает. Каждый вызов занимает кадр в стеке, поэтому глубина n требует O(n) памяти, а бесконечная рекурсия переполняет стек. | Rekurzia potrebuje <b>základný prípad</b> a krok, ktorý sa k nemu blíži. Každé volanie má rámec v zásobníku, takže hĺbka n zaberie O(n) pamäte a nekonečná rekurzia spôsobí pretečenie zásobníka.
c // recursion                         // the same with a loop
c int fact(int n) {                    int fact(int n) {
c   if (n <= 1) return 1;                int r = 1;
c   return n * fact(n - 1);              for (int i = 2; i <= n; i++) r *= i;
c }                                      return r;
c                                      }
l Simple (tail) recursion becomes a loop with a variable. Tree recursion needs your own stack or saved results. | Простая (хвостовая) рекурсия превращается в цикл с переменной. Древовидной нужен свой стек или сохранение результатов. | Jednoduchá (chvostová) rekurzia sa zmení na cyklus s premennou. Stromová potrebuje vlastný zásobník alebo uložené výsledky.
l Naive Fibonacci makes an exponential number of calls; with memoisation O(n). | Наивный Фибоначчи делает экспоненциальное число вызовов; с мемоизацией — O(n). | Naivný Fibonacci urobí exponenciálny počet volaní; s memoizáciou O(n).
T Procedure | Процедура | Procedúra | Named block of commands that can be called with parameters | Именованный блок команд, который вызывают с параметрами | Pomenovaný blok príkazov volaný s parametrami
T Function | Функция | Funkcia | Subprogram that returns a value | Подпрограмма, возвращающая значение | Podprogram, ktorý vráti hodnotu
T Base case | Базовый случай | Základný prípad | Condition under which recursion stops | Условие, при котором рекурсия останавливается | Podmienka, pri ktorej sa rekurzia zastaví
T Tail recursion | Хвостовая рекурсия | Chvostová rekurzia | The recursive call is the last action of the function | Рекурсивный вызов — последнее действие функции | Rekurzívne volanie je poslednou činnosťou funkcie
T Call stack | Стек вызовов | Zásobník volaní | Stores return addresses and local variables of active calls | Хранит адреса возврата и локальные переменные активных вызовов | Ukladá návratové adresy a lokálne premenné aktívnych volaní
T Pass by value | Передача по значению | Odovzdanie hodnotou | The procedure receives a copy of the argument | Процедура получает копию аргумента | Procedúra dostane kópiu argumentu
T Pass by reference | Передача по ссылке | Odovzdanie odkazom | The procedure works directly with the caller's variable | Процедура работает прямо с переменной вызывающего | Procedúra pracuje priamo s premennou volajúceho
T Local variable | Локальная переменная | Lokálna premenná | Exists only inside its block or function | Существует только внутри своего блока или функции | Existuje iba vo svojom bloku alebo funkcii
T Loop invariant | Инвариант цикла | Invariant cyklu | Statement that is true before and after every pass of the loop | Утверждение, верное до и после каждого шага цикла | Tvrdenie pravdivé pred každým prechodom cyklu aj po ňom
T Memoisation | Мемоизация | Memoizácia | Saving results of calls so that they are not computed again | Сохранение результатов вызовов, чтобы не считать снова | Ukladanie výsledkov volaní, aby sa nepočítali znova
T Side effect | Побочный эффект | Vedľajší efekt | A function changes something outside itself | Функция меняет что-то за своими пределами | Funkcia zmení niečo mimo seba
+ The body of a do-while loop runs at least once. | Тело цикла do-while выполняется минимум один раз. | Telo cyklu do-while sa vykoná aspoň raz.
+ Every recursion can be rewritten as a loop, if needed with an explicit stack. | Любую рекурсию можно переписать циклом, при необходимости с явным стеком. | Každú rekurziu možno prepísať na cyklus, prípadne s explicitným zásobníkom.
+ With pass by value, a change inside the procedure does not affect the original. | При передаче по значению изменение внутри процедуры не влияет на оригинал. | Pri odovzdaní hodnotou zmena v procedúre neovplyvní originál.
+ Recursion without a reachable base case leads to a stack overflow. | Рекурсия без достижимого базового случая ведёт к переполнению стека. | Rekurzia bez dosiahnuteľného základného prípadu vedie k pretečeniu zásobníka.
+ The continue statement skips the rest of the current pass. | Оператор continue пропускает остаток текущего шага. | Príkaz continue preskočí zvyšok aktuálneho prechodu.
+ Local variables of each recursive call are independent. | Локальные переменные каждого рекурсивного вызова независимы. | Lokálne premenné každého rekurzívneho volania sú nezávislé.
- A while loop always runs at least once. | Цикл while всегда выполняется хотя бы раз. | Cyklus while sa vždy vykoná aspoň raz.
> If the condition is false at the start, it does not run. | Если условие сразу ложно, он не выполнится. | Ak je podmienka na začiatku nepravdivá, nevykoná sa.
- Recursion always needs less memory than a loop. | Рекурсия всегда требует меньше памяти, чем цикл. | Rekurzia vždy potrebuje menej pamäte než cyklus.
> Every call takes a stack frame. | Каждый вызов занимает кадр стека. | Každé volanie zaberie rámec v zásobníku.
- The break statement ends the whole program. | Оператор break завершает всю программу. | Príkaz break ukončí celý program.
> It ends only the nearest loop or switch. | Он завершает только ближайший цикл или switch. | Ukončí iba najbližší cyklus alebo switch.
- In C, swap(int a, int b) exchanges the caller's variables. | В C функция swap(int a, int b) меняет местами переменные вызывающего. | V jazyku C swap(int a, int b) vymení premenné volajúceho.
> It exchanges only copies; pointers are needed. | Она меняет только копии, нужны указатели. | Vymení iba kópie; treba ukazovatele.
- A local variable keeps its value between two ordinary calls. | Локальная переменная сохраняет значение между обычными вызовами. | Lokálna premenná si uchová hodnotu medzi bežnými volaniami.
> It disappears after return, unless it is static. | После возврата она исчезает, если не static. | Po návrate zanikne, ak nie je static.
- The naive recursive Fibonacci function runs in O(n). | Наивная рекурсивная функция Фибоначчи работает за O(n). | Naivná rekurzívna Fibonacciho funkcia beží v O(n).
> The number of calls grows exponentially. | Число вызовов растёт экспоненциально. | Počet volaní rastie exponenciálne.
?1 Which loop is best for reading input until the user enters a valid number (at least one attempt)? | Какой цикл лучше для ввода, пока пользователь не введёт верное число (минимум одна попытка)? | Ktorý cyklus je najlepší na čítanie vstupu, kým používateľ nezadá platné číslo (aspoň jeden pokus)?
* do-while
x for with a fixed number of steps | for с фиксированным числом шагов | for s pevným počtom krokov
x while with a condition false at the start | while с изначально ложным условием | while s podmienkou na začiatku nepravdivou
x switch
> The check comes after the first attempt. | Проверка идёт после первой попытки. | Kontrola nasleduje po prvom pokuse.
`);

topic('s3', 'UML diagrams | Диаграммы UML | Modelovanie softvéru v UML', String.raw`
h Structure and behaviour | Структура и поведение | Štruktúra a správanie
th Diagram ; Question it answers | Диаграмма ; На какой вопрос отвечает | Diagram ; Na čo odpovedá
tr Class ; What parts is the system made of? | Классов ; Из каких частей состоит система? | Tried ; Z akých častí sa systém skladá?
tr Sequence ; Who sends messages to whom, and in what order? | Последовательности ; Кто кому и в каком порядке шлёт сообщения? | Sekvencií ; Kto komu a v akom poradí posiela správy?
tr Activity ; What is the flow of steps and decisions? | Активности ; Каков поток шагов и решений? | Aktivít ; Aký je tok krokov a rozhodnutí?
tr Use case ; Who uses the system and for what? | Прецедентов (use case) ; Кто и зачем пользуется системой? | Prípadov použitia ; Kto a na čo systém používa?
h Class diagram | Диаграмма классов | Diagram tried
d classes
p A class box has three parts: name, attributes, operations. Visibility: <b>+</b> public, <b>−</b> private, <b>#</b> protected, <b>~</b> package. | Прямоугольник класса состоит из трёх частей: имя, атрибуты, операции. Видимость: <b>+</b> public, <b>−</b> private, <b>#</b> protected, <b>~</b> package. | Trieda má tri časti: názov, atribúty, operácie. Viditeľnosť: <b>+</b> public, <b>−</b> private, <b>#</b> protected, <b>~</b> package.
th Relationship ; Notation ; Meaning | Связь ; Обозначение ; Смысл | Vzťah ; Značka ; Význam
tr Association ; solid line ; objects know each other | Ассоциация ; сплошная линия ; объекты знают друг о друге | Asociácia ; plná čiara ; objekty sa poznajú
tr Aggregation ; empty diamond at the whole ; the part can live alone | Агрегация ; пустой ромб у целого ; часть живёт отдельно | Agregácia ; prázdny kosoštvorec pri celku ; časť môže existovať sama
tr Composition ; filled diamond at the whole ; the part ends with the whole | Композиция ; закрашенный ромб у целого ; часть исчезает вместе с целым | Kompozícia ; plný kosoštvorec pri celku ; časť zaniká s celkom
tr Generalisation ; solid line, empty triangle ; inheritance | Обобщение ; сплошная линия, пустой треугольник ; наследование | Generalizácia ; plná čiara, prázdny trojuholník ; dedenie
tr Realisation ; dashed line, empty triangle ; class implements interface | Реализация ; пунктир, пустой треугольник ; класс реализует интерфейс | Realizácia ; prerušovaná čiara, prázdny trojuholník ; trieda implementuje rozhranie
tr Dependency ; dashed arrow ; temporary use | Зависимость ; пунктирная стрелка ; временное использование | Závislosť ; prerušovaná šípka ; dočasné použitie
p <b>Multiplicity</b> is written at the far end: "Library 1 — 0..* Book" means one library has any number of books and each book belongs to exactly one library. | <b>Кратность</b> читают на дальнем конце: «Library 1 — 0..* Book» — у библиотеки любое число книг, а каждая книга принадлежит ровно одной библиотеке. | <b>Násobnosť</b> čítame na vzdialenom konci: „Library 1 — 0..* Book“ – knižnica má ľubovoľný počet kníh a každá kniha patrí práve jednej knižnici.
h Sequence diagram | Диаграмма последовательности | Diagram sekvencií
d sequence
l Vertical dashed line: lifeline. Narrow rectangle: activation. Time goes down. | Вертикальный пунктир: линия жизни. Узкий прямоугольник: активация. Время идёт вниз. | Zvislá prerušovaná čiara: čiara života. Úzky obdĺžnik: aktivácia. Čas plynie nadol.
l Filled arrowhead: synchronous call. Open arrowhead: asynchronous. Dashed arrow: return. | Закрашенная стрелка: синхронный вызов. Открытая: асинхронный. Пунктир: возврат. | Plná šípka: synchrónne volanie. Otvorená: asynchrónne. Prerušovaná: návrat.
l Fragments: <b>alt</b> (if–else), <b>opt</b> (if), <b>loop</b>, <b>par</b> (parallel). | Фрагменты: <b>alt</b> (if–else), <b>opt</b> (if), <b>loop</b>, <b>par</b> (параллельно). | Fragmenty: <b>alt</b> (if–else), <b>opt</b> (if), <b>loop</b>, <b>par</b> (paralelne).
h Activity diagram | Диаграмма активности | Diagram aktivít
d activity
l Diamond: decision or merge. Thick bar: <b>fork</b> (start of parallel flows) or <b>join</b> (waits for all). Swimlanes show who does the step. | Ромб: решение или слияние. Толстая черта: <b>fork</b> (начало параллельных потоков) или <b>join</b> (ждёт всех). Дорожки показывают исполнителя. | Kosoštvorec: rozhodnutie alebo zlúčenie. Hrubá čiara: <b>fork</b> (začiatok paralelných tokov) alebo <b>join</b> (čaká na všetky). Plavecké dráhy ukazujú, kto krok vykonáva.
T Association | Ассоциация | Asociácia | Lasting structural link between objects of two classes | Постоянная структурная связь между объектами двух классов | Trvalé štrukturálne spojenie objektov dvoch tried
T Aggregation | Агрегация | Agregácia | Whole–part relationship where the part can exist without the whole | Связь целое–часть, где часть может жить без целого | Vzťah celok–časť, kde časť môže existovať bez celku
T Composition | Композиция | Kompozícia | Whole–part relationship where the part is destroyed with the whole | Связь целое–часть, где часть уничтожается вместе с целым | Vzťah celok–časť, kde časť zaniká spolu s celkom
T Generalisation | Обобщение | Generalizácia | Relationship between a general class and a special one (inheritance) | Связь общего класса с частным (наследование) | Vzťah všeobecnej a špeciálnej triedy (dedenie)
T Realisation | Реализация | Realizácia | A class fulfils the contract of an interface | Класс выполняет контракт интерфейса | Trieda napĺňa zmluvu rozhrania
T Dependency | Зависимость | Závislosť | One element temporarily uses another, for example as a parameter | Один элемент временно использует другой, например как параметр | Jeden prvok dočasne používa druhý, napríklad ako parameter
T Multiplicity | Кратность | Násobnosť | How many objects can take part in an association | Сколько объектов может участвовать в ассоциации | Koľko objektov sa môže zúčastniť asociácie
T Lifeline | Линия жизни | Čiara života | Represents one participant during time in a sequence diagram | Показывает участника во времени на диаграмме последовательности | Znázorňuje účastníka v čase v diagrame sekvencií
T Fork | Разделение (fork) | Rozvetvenie (fork) | Splits one flow into several parallel flows | Делит один поток на несколько параллельных | Rozdelí jeden tok na viac paralelných
T Join | Соединение (join) | Spojenie (join) | Waits until all parallel flows have finished | Ждёт завершения всех параллельных потоков | Čaká na skončenie všetkých paralelných tokov
T Swimlane | Дорожка (swimlane) | Plavecká dráha | Shows who is responsible for the activity | Показывает, кто отвечает за действие | Ukazuje, kto zodpovedá za aktivitu
+ In a sequence diagram time goes from top to bottom. | На диаграмме последовательности время идёт сверху вниз. | V diagrame sekvencií plynie čas zhora nadol.
+ A filled diamond marks composition. | Закрашенный ромб обозначает композицию. | Plný kosoštvorec označuje kompozíciu.
+ The symbol # marks protected visibility. | Символ # обозначает видимость protected. | Symbol # označuje viditeľnosť protected.
+ The class diagram is a structural diagram. | Диаграмма классов — структурная. | Diagram tried je štrukturálny diagram.
+ The alt fragment expresses if–else in a sequence diagram. | Фрагмент alt выражает if–else на диаграмме последовательности. | Fragment alt vyjadruje if–else v diagrame sekvencií.
+ The triangle of generalisation points to the parent class. | Треугольник обобщения указывает на родительский класс. | Trojuholník generalizácie ukazuje na rodičovskú triedu.
- In aggregation the parts are destroyed together with the whole. | При агрегации части уничтожаются вместе с целым. | Pri agregácii časti zanikajú spolu s celkom.
> That is composition. | Это композиция. | To je kompozícia.
- A diamond in an activity diagram means parallel work. | Ромб на диаграмме активности означает параллельную работу. | Kosoštvorec v diagrame aktivít znamená paralelnú prácu.
> A diamond is a decision; a thick bar marks parallelism. | Ромб — решение, а параллельность — толстая черта. | Kosoštvorec je rozhodnutie; paralelnosť značí hrubá čiara.
- The multiplicity 0..1 means at least one object. | Кратность 0..1 означает минимум один объект. | Násobnosť 0..1 znamená aspoň jeden objekt.
> It means none or one; at least one is 1..*. | Это ноль или один; минимум один — 1..*. | Znamená žiadny alebo jeden; aspoň jeden je 1..*.
- A dashed arrow in a sequence diagram is a synchronous call. | Пунктирная стрелка на диаграмме последовательности — синхронный вызов. | Prerušovaná šípka v diagrame sekvencií je synchrónne volanie.
> It is a return message. | Это возврат. | Je to návratová správa.
- A class diagram shows the order of messages in time. | Диаграмма классов показывает порядок сообщений во времени. | Diagram tried ukazuje poradie správ v čase.
> The sequence diagram does. | Это делает диаграмма последовательности. | To robí diagram sekvencií.
- Realisation is drawn with a solid line and a filled diamond. | Реализацию рисуют сплошной линией с закрашенным ромбом. | Realizácia sa kreslí plnou čiarou s plným kosoštvorcom.
> It is a dashed line with an empty triangle. | Это пунктир с пустым треугольником. | Je to prerušovaná čiara s prázdnym trojuholníkom.
% Which relationship fits best? | Какая связь подходит лучше всего? | Ktorý vzťah je najvhodnejší?
= g | Generalisation | Обобщение | Generalizácia
= c | Composition | Композиция | Kompozícia
= a | Aggregation | Агрегация | Agregácia
= r | Realisation | Реализация | Realizácia
= d | Dependency | Зависимость | Závislosť
@ g | Car – Vehicle | Автомобиль – Транспортное средство | Auto – Vozidlo
@ g | Student – Person | Студент – Человек | Študent – Osoba
@ c | Order – order line | Заказ – строка заказа | Objednávka – položka objednávky
@ c | Building – room | Здание – комната | Budova – miestnosť
@ a | Team – player | Команда – игрок | Tím – hráč
@ a | Playlist – song | Плейлист – песня | Playlist – skladba
@ r | ArrayList – List interface | ArrayList – интерфейс List | ArrayList – rozhranie List
@ d | A method receives a Printer object only as a parameter | Метод получает объект Printer только как параметр | Metóda dostane objekt Printer iba ako parameter
% Which UML diagram do you use? | Какую диаграмму UML использовать? | Ktorý diagram UML použijete?
= c | Class diagram | Диаграмма классов | Diagram tried
= s | Sequence diagram | Диаграмма последовательности | Diagram sekvencií
= a | Activity diagram | Диаграмма активности | Diagram aktivít
= u | Use case diagram | Диаграмма прецедентов | Diagram prípadov použitia
@ c | Attributes, operations and links between classes | Атрибуты, операции и связи классов | Atribúty, operácie a vzťahy tried
@ s | Order of calls between objects at login | Порядок вызовов между объектами при входе | Poradie volaní medzi objektmi pri prihlásení
@ a | Steps of order processing with decisions and parallel work | Шаги обработки заказа с решениями и параллельной работой | Kroky spracovania objednávky s rozhodnutiami a paralelnou prácou
@ u | Actors and the services the system offers them | Акторы и услуги, которые им даёт система | Aktéri a služby, ktoré im systém ponúka
`);

topic('s4', 'Use cases | Use cases (прецеденты) | Prípady použitia', String.raw`
h Purpose | Назначение | Účel
p A use case describes how an actor reaches a <b>goal</b> with the system. It says what the system does from outside, not how it is programmed. It is used for requirements, agreement with the customer and for test design. | Use case описывает, как актор достигает <b>цели</b> с помощью системы. Он говорит, что система делает снаружи, а не как она запрограммирована. Нужен для требований, согласования с заказчиком и тестов. | Prípad použitia opisuje, ako aktér dosiahne <b>cieľ</b> pomocou systému. Hovorí, čo systém robí navonok, nie ako je naprogramovaný. Slúži na požiadavky, dohodu so zákazníkom a návrh testov.
d usecase
h Relationships | Связи | Vzťahy
l <b>«include»</b>: the included part <b>always</b> runs. The arrow goes from the base to the included use case. | <b>«include»</b>: включённая часть выполняется <b>всегда</b>. Стрелка идёт от базового к включаемому. | <b>«include»</b>: zahrnutá časť sa vykoná <b>vždy</b>. Šípka ide od základného k zahrnutému.
l <b>«extend»</b>: the extension runs <b>only under a condition</b>. The arrow goes from the extension to the base. | <b>«extend»</b>: расширение выполняется <b>только при условии</b>. Стрелка идёт от расширения к базовому. | <b>«extend»</b>: rozšírenie sa vykoná <b>iba za podmienky</b>. Šípka ide od rozšírenia k základnému.
l <b>Generalisation</b> is possible between actors and between use cases. | <b>Обобщение</b> возможно между акторами и между use cases. | <b>Generalizácia</b> je možná medzi aktérmi aj medzi prípadmi použitia.
h Example: Log in | Пример: «Вход в систему» | Príklad: Prihlásenie do systému
l <b>Actor</b>: registered user. <b>Precondition</b>: the user has an account. <b>Postcondition</b>: the user is logged in. | <b>Актор</b>: зарегистрированный пользователь. <b>Предусловие</b>: есть учётная запись. <b>Постусловие</b>: пользователь вошёл. | <b>Aktér</b>: registrovaný používateľ. <b>Vstupná podmienka</b>: používateľ má účet. <b>Výstupná podmienka</b>: používateľ je prihlásený.
l 1. The user opens the login page. | 1. Пользователь открывает страницу входа. | 1. Používateľ otvorí prihlasovaciu stránku.
l 2. The system asks for the name and password. | 2. Система просит имя и пароль. | 2. Systém požiada o meno a heslo.
l 3. The user enters the data. | 3. Пользователь вводит данные. | 3. Používateľ zadá údaje.
l 4. The system checks the data. | 4. Система проверяет данные. | 4. Systém overí údaje.
l 5. The system opens the home page. | 5. Система открывает главную страницу. | 5. Systém zobrazí úvodnú stránku.
l <b>4a. Wrong password</b>: the system shows an error and the flow returns to step 2. | <b>4a. Неверный пароль</b>: система показывает ошибку, поток возвращается к шагу 2. | <b>4a. Nesprávne heslo</b>: systém zobrazí chybu a tok sa vráti na krok 2.
l <b>4b. Third wrong attempt</b>: the system locks the account and the use case ends. | <b>4b. Третья ошибка</b>: система блокирует учётную запись, use case завершается. | <b>4b. Tretí neúspešný pokus</b>: systém zablokuje účet a prípad použitia sa skončí.
p Writing rules: name = verb + object ("Borrow a book"), each step has one subject, actor and system take turns, no buttons and database details. | Правила: название = глагол + объект («Взять книгу»), у шага одно действующее лицо, актор и система чередуются, без кнопок и деталей базы. | Pravidlá: názov = sloveso + predmet („Požičať knihu“), krok má jeden podmet, aktér a systém sa striedajú, bez tlačidiel a detailov databázy.
T Actor | Актор | Aktér | Role of a user or another system outside the modelled system | Роль пользователя или другой системы вне моделируемой | Rola používateľa alebo iného systému mimo modelovaného systému
T Use case | Прецедент (use case) | Prípad použitia | Description of how the system gives the actor a valuable result | Описание того, как система даёт актору ценный результат | Opis toho, ako systém poskytne aktérovi hodnotný výsledok
T Main flow | Основной поток | Hlavný tok | Sequence of steps when everything goes well | Последовательность шагов, когда всё идёт успешно | Postupnosť krokov, keď všetko prebehne úspešne
T Alternative flow | Альтернативный поток | Alternatívny tok | Different or error course branching from a step | Другой или ошибочный ход, ответвляющийся от шага | Iný alebo chybový priebeh odbočujúci z kroku
T Include | = | = | The base use case always runs another use case | Базовый use case всегда выполняет другой | Základný prípad použitia vždy vykoná iný
T Extend | = | = | Optional behaviour added under a certain condition | Необязательное поведение, добавляемое при условии | Voliteľné správanie pridané za určitej podmienky
T Precondition | Предусловие | Vstupná podmienka | Must be true before the use case starts | Должно быть верно до начала use case | Musí platiť pred začiatkom prípadu použitia
T Postcondition | Постусловие | Výstupná podmienka | State of the system after the use case ends | Состояние системы после завершения use case | Stav systému po skončení prípadu použitia
T System boundary | Граница системы | Hranica systému | Separates what belongs to the system from its surroundings | Отделяет то, что входит в систему, от окружения | Oddeľuje to, čo patrí do systému, od okolia
T Extension point | Точка расширения | Bod rozšírenia | Place in the base use case where an extension can join | Место в базовом use case, где подключается расширение | Miesto v základnom prípade, kde sa môže pripojiť rozšírenie
+ An actor can be another system or a device. | Актором может быть другая система или устройство. | Aktérom môže byť iný systém alebo zariadenie.
+ The «include» arrow points to the included use case. | Стрелка «include» указывает на включаемый use case. | Šípka «include» smeruje k zahrnutému prípadu použitia.
+ The «extend» arrow points to the base use case. | Стрелка «extend» указывает на базовый use case. | Šípka «extend» smeruje k základnému prípadu použitia.
+ The base use case makes sense even without its extension. | Базовый use case имеет смысл и без расширения. | Základný prípad použitia má zmysel aj bez rozšírenia.
+ One person can play the role of several actors. | Один человек может выступать в роли нескольких акторов. | Jedna osoba môže vystupovať ako viac aktérov.
+ Include is useful for behaviour shared by several use cases. | Include удобен для поведения, общего для нескольких use cases. | Include sa hodí na správanie spoločné pre viac prípadov použitia.
- «extend» means that the behaviour always runs. | «extend» означает, что поведение выполняется всегда. | «extend» znamená, že správanie sa vykoná vždy.
> Always is «include»; extend has a condition. | Всегда — это «include», у extend есть условие. | Vždy je «include»; extend má podmienku.
- An actor is always a particular person. | Актор — всегда конкретный человек. | Aktér je vždy konkrétna osoba.
> It is a role; it can be a system too. | Это роль, ею может быть и система. | Je to rola; môže ňou byť aj systém.
- A use case describes the database structure. | Use case описывает структуру базы данных. | Prípad použitia opisuje štruktúru databázy.
> It describes behaviour visible from outside. | Он описывает поведение, видимое снаружи. | Opisuje správanie viditeľné zvonka.
- A use case can have only one alternative flow. | У use case может быть только один альтернативный поток. | Prípad použitia môže mať iba jeden alternatívny tok.
> There can be any number of them. | Их может быть сколько угодно. | Môže ich byť ľubovoľný počet.
- Actors are drawn inside the system boundary. | Акторов рисуют внутри границы системы. | Aktéri sa kreslia vnútri hranice systému.
> Actors are outside, use cases are inside. | Акторы снаружи, use cases внутри. | Aktéri sú vonku, prípady použitia vnútri.
- A use case diagram shows the order of steps. | Диаграмма use case показывает порядок шагов. | Diagram prípadov použitia ukazuje poradie krokov.
> The order is in the text, or in an activity or sequence diagram. | Порядок указан в тексте либо на диаграмме активности или последовательности. | Poradie je v texte alebo v diagrame aktivít či sekvencií.
% «include» or «extend»? | «include» или «extend»? | «include» alebo «extend»?
= i | «include»
= e | «extend»
@ i | Withdraw cash → verify PIN (every time) | Снять деньги → проверить PIN (каждый раз) | Vybrať hotovosť → overiť PIN (zakaždým)
@ i | Place an order → calculate the price | Оформить заказ → рассчитать цену | Vytvoriť objednávku → vypočítať cenu
@ i | Enrol in a course → check capacity (always) | Записаться на курс → проверить места (всегда) | Zapísať predmet → overiť kapacitu (vždy)
@ i | Transfer money → write to the audit log (always) | Перевести деньги → записать в журнал (всегда) | Previesť peniaze → zapísať do auditu (vždy)
@ e | Pay → apply a discount code, if the customer has one | Оплатить → применить промокод, если он есть | Zaplatiť → uplatniť zľavový kód, ak ho zákazník má
@ e | Return a book → pay a fine, if it is late | Вернуть книгу → оплатить штраф, если просрочена | Vrátiť knihu → zaplatiť pokutu, ak mešká
@ e | Withdraw cash → print a receipt, if requested | Снять деньги → напечатать чек по желанию | Vybrať hotovosť → vytlačiť potvrdenku na požiadanie
@ e | Search → show help, if nothing was found | Поиск → показать подсказку, если ничего не найдено | Hľadať → zobraziť pomoc, ak sa nič nenašlo
`);

topic('s5', 'Design patterns | Шаблоны проектирования | Návrhové vzory', String.raw`
h What a pattern is | Что такое паттерн | Čo je návrhový vzor
p A design pattern is a <b>proven, named solution to a repeated design problem</b>. It is not finished code but a description of roles and their cooperation. It has a name, a problem, a solution and consequences. | Паттерн — <b>проверенное, имеющее имя решение повторяющейся задачи проектирования</b>. Это не готовый код, а описание ролей и их взаимодействия. У него есть имя, задача, решение и последствия. | Návrhový vzor je <b>overené, pomenované riešenie opakujúceho sa návrhového problému</b>. Nie je to hotový kód, ale opis rolí a ich spolupráce. Má názov, problém, riešenie a dôsledky.
th Group ; Concerns ; Patterns | Группа ; О чём ; Паттерны | Skupina ; Týka sa ; Vzory
tr Creational ; creating objects ; Singleton, Factory Method, Abstract Factory, Builder, Prototype | Порождающие ; создание объектов ; Singleton, Factory Method, Abstract Factory, Builder, Prototype | Vytváracie ; tvorba objektov ; Singleton, Factory Method, Abstract Factory, Builder, Prototype
tr Structural ; composing objects ; Adapter, Decorator, Facade, Composite, Proxy, Bridge | Структурные ; соединение объектов ; Adapter, Decorator, Facade, Composite, Proxy, Bridge | Štrukturálne ; skladanie objektov ; Adapter, Decorator, Facade, Composite, Proxy, Bridge
tr Behavioural ; cooperation ; Observer, Strategy, Command, State, Template Method, Iterator | Поведенческие ; взаимодействие ; Observer, Strategy, Command, State, Template Method, Iterator | Behaviorálne ; spolupráca ; Observer, Strategy, Command, State, Template Method, Iterator
h Singleton | Singleton | Singleton
c class Config {
c   private static final Config INSTANCE = new Config();
c   private Config() {}
c   static Config get() { return INSTANCE; }
c }
p Risks: hidden global state, difficult testing, care with threads when created lazily. | Риски: скрытое глобальное состояние, трудно тестировать, осторожно с потоками при ленивом создании. | Riziká: skrytý globálny stav, ťažké testovanie, pozor na vlákna pri lenivom vytváraní.
h Observer | Observer | Observer
d observer
p The subject keeps a list of observers and notifies them of a change. Good for GUI events and notifications. <b>Risks</b>: forgotten unsubscribing (memory leak), unclear order of notification, chains of updates, slow observers. | Субъект хранит список наблюдателей и уведомляет их об изменении. Подходит для событий GUI и уведомлений. <b>Риски</b>: забыли отписаться (утечка памяти), неясный порядок уведомлений, цепочки обновлений, медленные наблюдатели. | Subjekt drží zoznam pozorovateľov a oznámi im zmenu. Vhodné pre udalosti GUI a notifikácie. <b>Riziká</b>: zabudnuté odhlásenie (únik pamäte), nejasné poradie notifikácií, reťazenie aktualizácií, pomalí pozorovatelia.
h Strategy and Factory | Strategy и Factory | Strategy a Factory
p <b>Strategy</b> puts interchangeable algorithms behind one interface (ways to pay, sort, compress) and replaces long if–else chains. <b>Factory Method</b> leaves the choice of the created class to a subclass. | <b>Strategy</b> прячет взаимозаменяемые алгоритмы за одним интерфейсом (оплата, сортировка, сжатие) и заменяет длинные if–else. <b>Factory Method</b> оставляет выбор создаваемого класса подклассу. | <b>Strategy</b> dá zameniteľné algoritmy za jedno rozhranie (platba, triedenie, kompresia) a nahradí dlhé if–else. <b>Factory Method</b> necháva výber vytváranej triedy na podtriedu.
h MVC | MVC | MVC
p <b>Model</b>: data and rules. <b>View</b>: display. <b>Controller</b>: accepts input and changes the model. The model does not depend on the view. MVC is an architectural pattern. | <b>Model</b>: данные и правила. <b>View</b>: отображение. <b>Controller</b>: принимает ввод и меняет модель. Модель не зависит от представления. MVC — архитектурный паттерн. | <b>Model</b>: údaje a pravidlá. <b>View</b>: zobrazenie. <b>Controller</b>: prijíma vstup a mení model. Model nezávisí od pohľadu. MVC je architektonický vzor.
T Singleton | = | = | Ensures that a class has only one instance with global access | Гарантирует один экземпляр класса с глобальным доступом | Zaručí jedinú inštanciu triedy s globálnym prístupom
T Factory Method | = | = | Leaves the decision which object to create to a subclass | Оставляет подклассу решение, какой объект создать | Necháva rozhodnutie, ktorý objekt vytvoriť, na podtriedu
T Observer | = | = | Informs dependent objects automatically about a change of state | Автоматически сообщает зависимым объектам об изменении состояния | Automaticky informuje závislé objekty o zmene stavu
T Strategy | = | = | Makes algorithms interchangeable behind a common interface | Делает алгоритмы взаимозаменяемыми за общим интерфейсом | Umožní zamieňať algoritmy za spoločným rozhraním
T Adapter | = | = | Converts one interface to another that the client expects | Преобразует один интерфейс в другой, ожидаемый клиентом | Prevedie jedno rozhranie na iné, ktoré klient očakáva
T Decorator | = | = | Adds behaviour to an object by wrapping it, with the same interface | Добавляет поведение, оборачивая объект с тем же интерфейсом | Pridá správanie obalením objektu s rovnakým rozhraním
T Facade | = | = | Gives a simple interface to a complex subsystem | Даёт простой интерфейс к сложной подсистеме | Poskytne jednoduché rozhranie k zložitému podsystému
T Composite | = | = | Works with single objects and tree structures in the same way | Одинаково работает с отдельными объектами и деревьями | Pracuje rovnako s jednotlivými objektmi aj so stromami
T Proxy | = | = | Stands in for an object and controls access to it | Замещает объект и контролирует доступ к нему | Zastupuje objekt a riadi prístup k nemu
T Command | = | = | Turns a request into an object, which makes undo and queues possible | Превращает запрос в объект, что позволяет отмену и очереди | Zmení požiadavku na objekt, čo umožní undo a fronty
T Builder | = | = | Creates a complex object step by step | Создаёт сложный объект шаг за шагом | Vytvára zložitý objekt krok za krokom
T Template Method | = | = | Fixes the skeleton of an algorithm and lets subclasses change its steps | Задаёт скелет алгоритма, а шаги меняют подклассы | Určí kostru algoritmu a kroky zmenia podtriedy
T MVC | = | = | Separates data, display and input handling | Разделяет данные, отображение и обработку ввода | Oddeľuje údaje, zobrazenie a spracovanie vstupu
+ A Singleton has a private constructor. | У Singleton приватный конструктор. | Singleton má privátny konštruktor.
+ In MVC the model does not depend on the view. | В MVC модель не зависит от представления. | V MVC model nezávisí od pohľadu.
+ Strategy lets you change an algorithm at run time. | Strategy позволяет менять алгоритм во время выполнения. | Strategy umožňuje meniť algoritmus počas behu.
+ An observer that is not removed can cause a memory leak. | Неотписанный наблюдатель может вызвать утечку памяти. | Neodhlásený pozorovateľ môže spôsobiť únik pamäte.
+ Several decorators can be nested around one object. | Вокруг одного объекта можно вложить несколько декораторов. | Okolo jedného objektu možno vnoriť viac dekorátorov.
+ A pattern describes a solution idea, not finished code. | Паттерн описывает идею решения, а не готовый код. | Vzor opisuje myšlienku riešenia, nie hotový kód.
- The more patterns a design uses, the better it is. | Чем больше паттернов в проекте, тем он лучше. | Čím viac vzorov návrh používa, tým je lepší.
> A pattern without a problem only adds complexity. | Паттерн без задачи лишь усложняет проект. | Vzor bez problému iba pridáva zložitosť.
- Singleton makes unit testing easier. | Singleton облегчает модульное тестирование. | Singleton uľahčuje jednotkové testovanie.
> Global state makes tests depend on each other. | Глобальное состояние делает тесты зависимыми. | Globálny stav robí testy závislými.
- Decorator changes the interface of the wrapped object. | Decorator меняет интерфейс обёрнутого объекта. | Decorator mení rozhranie obaleného objektu.
> It keeps the interface; Adapter changes it. | Он сохраняет интерфейс, меняет его Adapter. | Rozhranie zachová; mení ho Adapter.
- In Observer, the observers must constantly ask the subject for changes. | В Observer наблюдатели должны постоянно спрашивать субъект об изменениях. | V Observeri sa musia pozorovatelia stále pýtať subjektu na zmeny.
> The subject notifies them itself. | Субъект сам их уведомляет. | Subjekt ich upozorní sám.
- Observer is a creational pattern. | Observer — порождающий паттерн. | Observer je vytvárací vzor.
> It is behavioural. | Он поведенческий. | Je behaviorálny.
- Strategy and State have different class diagrams, so they cannot be confused. | У Strategy и State разные диаграммы классов, поэтому их не спутать. | Strategy a State majú odlišné diagramy tried, preto sa nedajú zameniť.
> The structure is almost the same; the intent is different. | Структура почти одинакова, различается цель. | Štruktúra je takmer rovnaká, líši sa zámer.
% Pattern group: | Группа паттернов: | Skupina vzorov:
= c | Creational | Порождающие | Vytváracie
= s | Structural | Структурные | Štrukturálne
= b | Behavioural | Поведенческие | Behaviorálne
@ c | Singleton
@ c | Abstract Factory
@ c | Builder
@ c | Prototype
@ s | Adapter
@ s | Decorator
@ s | Facade
@ s | Composite
@ s | Proxy
@ b | Observer
@ b | Strategy
@ b | Command
@ b | Iterator
@ b | State
% Which pattern solves it? | Какой паттерн решает задачу? | Ktorý vzor to rieši?
= o | Observer
= s | Strategy
= a | Adapter
= d | Decorator
= f | Facade
= c | Command
= t | Composite
= p | Proxy
@ o | Several charts must be redrawn when the data changes | Несколько графиков нужно перерисовать при изменении данных | Pri zmene údajov treba prekresliť viac grafov
@ o | Subscribers get a message when a product is in stock again | Подписчики получают сообщение, когда товар снова в наличии | Odberatelia dostanú správu, keď je tovar opäť na sklade
@ s | The user chooses card, transfer or cash and the payment code does not change | Пользователь выбирает карту, перевод или наличные, а код оплаты не меняется | Používateľ si vyberie kartu, prevod či hotovosť a kód platby sa nemení
@ s | Navigation can calculate the fastest or the shortest route | Навигатор считает быстрейший или кратчайший маршрут | Navigácia počíta najrýchlejšiu alebo najkratšiu trasu
@ a | An old library has different method names than our code expects | У старой библиотеки не те имена методов, что ждёт наш код | Stará knižnica má iné názvy metód, než náš kód očakáva
@ d | Encryption and compression are added to a data stream as needed | К потоку данных по желанию добавляют шифрование и сжатие | K dátovému toku sa podľa potreby pridá šifrovanie a kompresia
@ f | One method playMovie() hides work with ten classes | Один метод playMovie() скрывает работу с десятью классами | Jedna metóda playMovie() skryje prácu s desiatimi triedami
@ c | An editor must support undo and redo | Редактору нужны отмена и повтор | Editor musí podporovať undo a redo
@ t | A folder contains files and other folders and we count the size in the same way | Папка содержит файлы и папки, размер считается одинаково | Priečinok obsahuje súbory aj priečinky a veľkosť počítame rovnako
@ p | A large image is loaded only when it is really displayed | Большая картинка загружается только при показе | Veľký obrázok sa načíta až pri skutočnom zobrazení
`);

topic('s6', 'Development process | Процесс разработки | Proces vývoja softvéru', String.raw`
h Waterfall | Водопадная модель | Vodopádový model
d waterfall
p Phases follow one another and each ends with a document. Suitable for stable, well-known requirements. Weakness: errors in requirements are found late, when repair is expensive. | Фазы идут друг за другом, каждая заканчивается документом. Подходит для стабильных понятных требований. Слабость: ошибки в требованиях находят поздно, когда исправлять дорого. | Fázy idú za sebou a každá sa končí dokumentom. Vhodný pre stabilné, dobre známe požiadavky. Slabina: chyby v požiadavkách sa nájdu neskoro, keď je oprava drahá.
h Agile and Scrum | Agile и Scrum | Agilný prístup a Scrum
p The Agile Manifesto values individuals and interactions, working software, customer collaboration and responding to change more than processes, documentation, contracts and plans. | Манифест Agile ценит людей и взаимодействие, работающий продукт, сотрудничество с заказчиком и готовность к изменениям выше процессов, документации, контрактов и планов. | Agilný manifest si cení ľudí a interakcie, fungujúci softvér, spoluprácu so zákazníkom a reakciu na zmenu viac než procesy, dokumentáciu, zmluvy a plány.
d scrum
l <b>Roles</b>: Product Owner (what and in what order), Scrum Master (process), Developers. | <b>Роли</b>: Product Owner (что и в каком порядке), Scrum Master (процесс), Developers. | <b>Roly</b>: Product Owner (čo a v akom poradí), Scrum Master (proces), Developers.
l <b>Events</b>: sprint (at most a month), planning, daily scrum (15 min), review (product), retrospective (process). | <b>События</b>: спринт (не дольше месяца), планирование, daily scrum (15 мин), review (продукт), ретроспектива (процесс). | <b>Udalosti</b>: šprint (najviac mesiac), plánovanie, daily scrum (15 min), review (produkt), retrospektíva (proces).
l <b>Artifacts</b>: product backlog, sprint backlog, increment. | <b>Артефакты</b>: product backlog, sprint backlog, инкремент. | <b>Artefakty</b>: product backlog, sprint backlog, inkrement.
h Requirements | Требования | Požiadavky
l <b>Functional</b>: what the system does. "A user can export an invoice to PDF." | <b>Функциональные</b>: что система делает. «Пользователь может выгрузить счёт в PDF». | <b>Funkcionálne</b>: čo systém robí. „Používateľ môže exportovať faktúru do PDF.“
l <b>Non-functional</b>: how well. "The page loads within 2 s for 1000 users." They must be measurable. | <b>Нефункциональные</b>: насколько хорошо. «Страница грузится до 2 с при 1000 пользователей». Должны быть измеримы. | <b>Nefunkcionálne</b>: ako dobre. „Stránka sa načíta do 2 s pri 1000 používateľoch.“ Musia byť merateľné.
l Stages: elicitation, analysis, specification, validation, change management. | Этапы: сбор, анализ, спецификация, проверка, управление изменениями. | Etapy: zber, analýza, špecifikácia, validácia, riadenie zmien.
h Testing | Тестирование | Testovanie
l <b>Levels</b>: unit → integration → system → acceptance. | <b>Уровни</b>: модульное → интеграционное → системное → приёмочное. | <b>Úrovne</b>: jednotkové → integračné → systémové → akceptačné.
l <b>Black box</b>: from the specification (equivalence classes, boundary values). <b>White box</b>: from the code (statement and branch coverage). | <b>Чёрный ящик</b>: по спецификации (классы эквивалентности, граничные значения). <b>Белый ящик</b>: по коду (покрытие операторов и ветвей). | <b>Čierna skrinka</b>: podľa špecifikácie (triedy ekvivalencie, hraničné hodnoty). <b>Biela skrinka</b>: podľa kódu (pokrytie príkazov a vetiev).
l <b>Verification</b>: are we building the product right? <b>Validation</b>: are we building the right product? | <b>Верификация</b>: правильно ли мы делаем продукт? <b>Валидация</b>: тот ли продукт мы делаем? | <b>Verifikácia</b>: robíme produkt správne? <b>Validácia</b>: robíme správny produkt?
c Cyclomatic complexity  V(G) = E − N + 2 = number of decisions + 1
h Management | Управление | Manažment
p Plan (WBS, Gantt chart, critical path), risks (probability × impact), quality, configuration (version control), team and cost. The <b>critical path</b> is the longest path; its delay delays the whole project. | План (WBS, диаграмма Ганта, критический путь), риски (вероятность × влияние), качество, конфигурация (контроль версий), команда и стоимость. <b>Критический путь</b> — самый длинный; его задержка сдвигает весь проект. | Plán (WBS, Ganttov diagram, kritická cesta), riziká (pravdepodobnosť × dopad), kvalita, konfigurácia (správa verzií), tím a náklady. <b>Kritická cesta</b> je najdlhšia; jej oneskorenie posunie celý projekt.
T Waterfall model | Водопадная модель | Vodopádový model | Phases follow one after another, each starts when the previous one ends | Фазы идут одна за другой, следующая начинается после предыдущей | Fázy nasledujú za sebou, ďalšia začne po skončení predchádzajúcej
T Sprint | Спринт | Šprint | Fixed period of at most a month that produces a usable increment | Фиксированный период до месяца, дающий готовый инкремент | Pevné obdobie najviac mesiac, ktoré prinesie použiteľný inkrement
T Product Owner | = | = | Responsible for the value of the product and the order of the backlog | Отвечает за ценность продукта и порядок бэклога | Zodpovedá za hodnotu produktu a poradie backlogu
T Scrum Master | = | = | Helps the team follow Scrum and removes obstacles | Помогает команде следовать Scrum и убирает препятствия | Pomáha tímu dodržiavať Scrum a odstraňuje prekážky
T Retrospective | Ретроспектива | Retrospektíva | Meeting where the team improves its own way of working | Встреча, где команда улучшает свой процесс работы | Stretnutie, na ktorom tím zlepšuje svoj spôsob práce
T Verification | Верификация | Verifikácia | Checks that the product meets its specification | Проверяет, что продукт соответствует спецификации | Overuje, či produkt zodpovedá špecifikácii
T Validation | Валидация | Validácia | Checks that the product meets the real needs of the customer | Проверяет, что продукт отвечает реальным нуждам заказчика | Overuje, či produkt spĺňa skutočné potreby zákazníka
T Regression testing | Регрессионное тестирование | Regresné testovanie | Repeats tests after a change to find newly broken functions | Повтор тестов после изменения, чтобы найти сломанное | Opakuje testy po zmene, aby našlo novo pokazené funkcie
T Acceptance testing | Приёмочное тестирование | Akceptačné testovanie | The customer decides whether to take over the product | Заказчик решает, принимать ли продукт | Zákazník rozhodne, či produkt prevezme
T Black-box testing | Тестирование чёрного ящика | Testovanie čiernej skrinky | Tests are based on the specification without knowledge of the code | Тесты строят по спецификации, не зная кода | Testy vychádzajú zo špecifikácie bez znalosti kódu
T Critical path | Критический путь | Kritická cesta | Longest chain of dependent tasks; it determines project length | Самая длинная цепочка зависимых задач, задаёт длину проекта | Najdlhší reťazec závislých úloh; určuje trvanie projektu
T Technical debt | Технический долг | Technický dlh | Future extra work caused by a quick, poor solution | Лишняя работа в будущем из-за быстрого плохого решения | Budúca práca navyše spôsobená rýchlym slabým riešením
+ In the waterfall model a requirements error found late is expensive. | В водопадной модели поздно найденная ошибка в требованиях обходится дорого. | Vo vodopádovom modeli je neskoro nájdená chyba v požiadavkách drahá.
+ The Product Owner orders the product backlog. | Порядок в product backlog определяет Product Owner. | Poradie v product backlogu určuje Product Owner.
+ A non-functional requirement should be measurable. | Нефункциональное требование должно быть измеримым. | Nefunkcionálna požiadavka má byť merateľná.
+ 100% branch coverage implies 100% statement coverage. | Покрытие ветвей 100% означает и покрытие операторов 100%. | 100 % pokrytie vetiev znamená aj 100 % pokrytie príkazov.
+ Testing can show the presence of errors, not their absence. | Тестирование показывает наличие ошибок, но не их отсутствие. | Testovanie môže ukázať prítomnosť chýb, nie ich neprítomnosť.
+ Integration tests check cooperation between modules. | Интеграционные тесты проверяют взаимодействие модулей. | Integračné testy overujú spoluprácu modulov.
- Agile means that nothing is planned or documented. | Agile означает, что ничего не планируют и не документируют. | Agilný prístup znamená, že sa nič neplánuje ani nedokumentuje.
> Planning is continuous and documentation is kept to what is useful. | Планируют постоянно, а документируют то, что полезно. | Plánuje sa priebežne a dokumentuje sa to, čo je užitočné.
- The Scrum Master assigns tasks to developers as their boss. | Scrum Master как начальник раздаёт задачи разработчикам. | Scrum Master ako nadriadený prideľuje úlohy vývojárom.
> The team organises itself. | Команда организует себя сама. | Tím sa organizuje sám.
- "The system must be fast" is a well-written requirement. | «Система должна быть быстрой» — хорошо записанное требование. | „Systém musí byť rýchly“ je dobre napísaná požiadavka.
> It cannot be measured or tested. | Его нельзя измерить и проверить. | Nedá sa zmerať ani otestovať.
- Validation compares the code with the specification. | Валидация сравнивает код со спецификацией. | Validácia porovnáva kód so špecifikáciou.
> That is verification. | Это верификация. | To je verifikácia.
- A sprint retrospective presents the product to the customer. | На ретроспективе продукт показывают заказчику. | Na retrospektíve sa produkt predstavuje zákazníkovi.
> That is the sprint review. | Это sprint review. | To je sprint review.
- 100% statement coverage proves that the program is correct. | Покрытие операторов 100% доказывает правильность программы. | 100 % pokrytie príkazov dokazuje správnosť programu.
> Wrong values and missing functions can remain. | Могут остаться неверные значения и недостающие функции. | Môžu zostať nesprávne hodnoty a chýbajúce funkcie.
% Functional or non-functional requirement? | Функциональное или нефункциональное требование? | Funkcionálna alebo nefunkcionálna požiadavka?
= f | Functional | Функциональное | Funkcionálna
= n | Non-functional | Нефункциональное | Nefunkcionálna
@ f | A reader can reserve a book | Читатель может забронировать книгу | Čitateľ si môže rezervovať knihu
@ f | The system sends an e-mail after registration | Система отправляет письмо после регистрации | Systém po registrácii pošle e-mail
@ f | The administrator can block a user | Администратор может заблокировать пользователя | Administrátor môže zablokovať používateľa
@ f | The application exports data to CSV | Приложение выгружает данные в CSV | Aplikácia exportuje údaje do CSV
@ n | The response comes within 2 seconds for 1000 users | Ответ приходит за 2 секунды при 1000 пользователей | Odpoveď príde do 2 sekúnd pri 1000 používateľoch
@ n | Availability is 99.9% per year | Доступность 99.9% в год | Dostupnosť je 99.9 % za rok
@ n | Passwords are stored only as a salted hash | Пароли хранятся только как хеш с солью | Heslá sa ukladajú iba ako hash so soľou
@ n | The application runs on Android 12 and newer | Приложение работает на Android 12 и новее | Aplikácia beží na Androide 12 a novšom
% Testing level: | Уровень тестирования: | Úroveň testovania:
= u | Unit | Модульное | Jednotkové
= i | Integration | Интеграционное | Integračné
= s | System | Системное | Systémové
= a | Acceptance | Приёмочное | Akceptačné
@ u | A test of one function with other parts replaced by mocks | Тест одной функции, остальное заменено заглушками | Test jednej funkcie, ostatné časti nahradené mockmi
@ i | A check that the order module saves data correctly through the database module | Проверка, что модуль заказов верно сохраняет через модуль базы | Overenie, že modul objednávok správne ukladá cez databázový modul
@ s | A test of the whole application against the specification | Тест всего приложения по спецификации | Test celej aplikácie podľa špecifikácie
@ a | The customer tries the product and signs the handover | Заказчик пробует продукт и подписывает приёмку | Zákazník vyskúša produkt a podpíše prevzatie
% Scrum role: | Роль в Scrum: | Rola v Scrume:
= p | Product Owner
= m | Scrum Master
= d | Developers
@ p | Decides which backlog item is the most important | Решает, какой элемент бэклога важнее | Rozhoduje, ktorá položka backlogu je najdôležitejšia
@ m | Helps remove an obstacle that blocks the team | Помогает убрать препятствие, мешающее команде | Pomáha odstrániť prekážku, ktorá brzdí tím
@ m | Teaches the team the rules of Scrum | Учит команду правилам Scrum | Učí tím pravidlá Scrumu
@ d | Creates the increment in the sprint | Создаёт инкремент в спринте | Vytvára inkrement v šprinte
@ d | Chooses how to do the technical work | Выбирает, как выполнить техническую работу | Vyberá spôsob technickej realizácie
`);
