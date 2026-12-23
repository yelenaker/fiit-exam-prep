topic('a1', 'Computer concept and classification | Концепция и классификация компьютеров | Koncepcia a klasifikácia počítačov', String.raw`
h Von Neumann model | Модель фон Неймана | Von Neumannov model
p A digital computer has five parts: the arithmetic logic unit (ALU), the control unit, memory, input and output. In the von Neumann model <b>instructions and data share one memory</b> and one bus, and the program is executed step by step under the control of the program counter. | Цифровой компьютер состоит из пяти частей: АЛУ, устройство управления, память, ввод и вывод. В модели фон Неймана <b>команды и данные лежат в одной памяти</b> и идут по одной шине, а программа выполняется последовательно под управлением счётчика команд. | Číslicový počítač má päť častí: aritmeticko-logickú jednotku (ALU), riadiacu jednotku, pamäť, vstup a výstup. Vo von Neumannovom modeli sú <b>inštrukcie a údaje v jednej pamäti</b> a idú po jednej zbernici; program sa vykonáva postupne podľa počítadla inštrukcií.
d vonneumann
p The shared path limits speed: the processor cannot fetch an instruction and data at the same moment. This is the <b>von Neumann bottleneck</b>. The <b>Harvard architecture</b> removes it with separate memories and buses. Modern CPUs are a mix: split L1 caches inside, one main memory outside. | Общий путь ограничивает скорость: процессор не может одновременно читать команду и данные. Это <b>узкое место фон Неймана</b>. <b>Гарвардская архитектура</b> решает проблему отдельными памятями и шинами. Современные процессоры смешанные: внутри раздельный кэш L1, снаружи одна память. | Spoločná cesta obmedzuje rýchlosť: procesor nemôže naraz čítať inštrukciu aj údaje. Ide o <b>von Neumannovo úzke hrdlo</b>. <b>Harvardská architektúra</b> ho odstraňuje oddelenými pamäťami a zbernicami. Moderné procesory sú zmiešané: vnútri oddelená L1 cache, vonku jedna hlavná pamäť.
th Property ; Von Neumann ; Harvard | Свойство ; Фон Нейман ; Гарвард | Vlastnosť ; Von Neumann ; Harvard
tr Memory ; one, shared ; two, separate | Память ; одна общая ; две раздельные | Pamäť ; jedna spoločná ; dve oddelené
tr Instruction and data in one cycle ; no ; yes | Команда и данные за один такт ; нет ; да | Inštrukcia a údaj v jednom takte ; nie ; áno
tr Typical use ; PCs, servers ; microcontrollers, DSP | Где используется ; ПК, серверы ; микроконтроллеры, DSP | Typické použitie ; PC, servery ; mikrokontroléry, DSP
h Clock and performance | Такт и производительность | Takt a výkonnosť
p The clock synchronises the processor. Period = 1 / frequency. Frequency alone does not tell you the speed: the number of instructions and cycles per instruction (CPI) matter as well. | Тактовый сигнал синхронизирует процессор. Период = 1 / частота. Одна частота ещё не говорит о скорости: важны число команд и тактов на команду (CPI). | Hodinový signál synchronizuje procesor. Perióda = 1 / frekvencia. Samotná frekvencia neurčuje rýchlosť: dôležitý je aj počet inštrukcií a taktov na inštrukciu (CPI).
c CPU time = instructions × CPI / frequency
c Example: 2·10⁹ instructions × 1.5 CPI / 3 GHz = 1 s
h Flynn's classification | Классификация Флинна | Flynnova klasifikácia
p Flynn sorts computers by the number of instruction streams and data streams. | Флинн делит компьютеры по числу потоков команд и потоков данных. | Flynn triedi počítače podľa počtu tokov inštrukcií a tokov údajov.
d flynn
l <b>SISD</b>: a classic single-core processor. | <b>SISD</b>: классический одноядерный процессор. | <b>SISD</b>: klasický jednojadrový procesor.
l <b>SIMD</b>: one instruction on many data items: vector instructions (SSE, AVX), GPU in principle. | <b>SIMD</b>: одна команда над многими данными: векторные команды (SSE, AVX), по принципу и GPU. | <b>SIMD</b>: jedna inštrukcia nad mnohými údajmi: vektorové inštrukcie (SSE, AVX), v princípe aj GPU.
l <b>MISD</b>: rare; redundant fault-tolerant systems are quoted as an example. | <b>MISD</b>: редкость; примером называют отказоустойчивые системы с дублированием. | <b>MISD</b>: zriedkavé; ako príklad sa uvádzajú redundantné systémy odolné proti poruchám.
l <b>MIMD</b>: multicore processors, clusters. | <b>MIMD</b>: многоядерные процессоры, кластеры. | <b>MIMD</b>: viacjadrové procesory, klastre.
T Von Neumann architecture | Архитектура фон Неймана | Von Neumannova architektúra | One memory and one bus for both instructions and data | Одна память и одна шина для команд и данных | Jedna pamäť a jedna zbernica pre inštrukcie aj údaje
T Harvard architecture | Гарвардская архитектура | Harvardská architektúra | Physically separate memories and buses for instructions and data | Физически раздельные памяти и шины для команд и данных | Fyzicky oddelené pamäte a zbernice pre inštrukcie a údaje
T SISD | = | = | One instruction stream works on one data stream | Один поток команд обрабатывает один поток данных | Jeden tok inštrukcií spracúva jeden tok údajov
T SIMD | = | = | One instruction is applied to many data items at once | Одна команда применяется сразу ко многим данным | Jedna inštrukcia sa naraz vykoná nad mnohými údajmi
T MISD | = | = | Several instruction streams work on the same data stream | Несколько потоков команд обрабатывают один поток данных | Viacero tokov inštrukcií spracúva ten istý tok údajov
T MIMD | = | = | Many processors run different instructions on different data | Много процессоров выполняют разные команды над разными данными | Viac procesorov vykonáva rôzne inštrukcie nad rôznymi údajmi
T Clock frequency | Тактовая частота | Taktovacia frekvencia | Number of clock cycles per second | Число тактов в секунду | Počet taktov za sekundu
T CPI | = | = | Average number of clock cycles per instruction | Среднее число тактов на одну команду | Priemerný počet taktov na jednu inštrukciu
T Von Neumann bottleneck | Узкое место фон Неймана | Von Neumannovo úzke hrdlo | Limited throughput of the shared path between processor and memory | Ограниченная пропускная способность общего пути между процессором и памятью | Obmedzená priepustnosť spoločnej cesty medzi procesorom a pamäťou
T Stored-program principle | Принцип хранимой программы | Princíp uloženého programu | The program is kept in memory in the same form as data | Программа хранится в памяти в том же виде, что и данные | Program je uložený v pamäti v rovnakej podobe ako údaje
+ In the von Neumann model, instructions and data are stored in the same memory. | В модели фон Неймана команды и данные хранятся в одной памяти. | Vo von Neumannovom modeli sú inštrukcie a údaje uložené v tej istej pamäti.
+ The Harvard architecture can fetch an instruction and access data at the same time. | Гарвардская архитектура может одновременно выбирать команду и обращаться к данным. | Harvardská architektúra dokáže naraz načítať inštrukciu a pristupovať k údajom.
+ A multicore processor belongs to the MIMD class. | Многоядерный процессор относится к классу MIMD. | Viacjadrový procesor patrí do triedy MIMD.
+ Vector instructions such as AVX are an example of SIMD. | Векторные команды, например AVX, это пример SIMD. | Vektorové inštrukcie, napríklad AVX, sú príkladom SIMD.
+ The clock period is the reciprocal of the clock frequency. | Период такта обратен тактовой частоте. | Perióda taktu je prevrátenou hodnotou frekvencie.
+ Flynn's classification is based on the number of instruction and data streams. | Классификация Флинна основана на числе потоков команд и данных. | Flynnova klasifikácia vychádza z počtu tokov inštrukcií a údajov.
- A processor with a higher frequency is always faster. | Процессор с большей частотой всегда быстрее. | Procesor s vyššou frekvenciou je vždy rýchlejší.
> Time also depends on instruction count and CPI. | Время зависит ещё от числа команд и CPI. | Čas závisí aj od počtu inštrukcií a CPI.
- In the Harvard architecture, instructions and data share one bus. | В гарвардской архитектуре команды и данные идут по одной шине. | V harvardskej architektúre zdieľajú inštrukcie a údaje jednu zbernicu.
> That is von Neumann; Harvard uses separate buses. | Это фон Нейман; в гарвардской шины раздельные. | To je von Neumann; Harvard má oddelené zbernice.
- SIMD means that every processor runs its own program. | SIMD означает, что каждый процессор выполняет свою программу. | SIMD znamená, že každý procesor vykonáva vlastný program.
> That describes MIMD. | Это описание MIMD. | To je opis MIMD.
- Flynn's classification sorts computers by memory size. | Классификация Флинна делит компьютеры по объёму памяти. | Flynnova klasifikácia triedi počítače podľa veľkosti pamäte.
> It counts instruction and data streams. | Она считает потоки команд и данных. | Počíta toky inštrukcií a údajov.
- The control unit performs arithmetic operations. | Устройство управления выполняет арифметические операции. | Riadiaca jednotka vykonáva aritmetické operácie.
> Arithmetic is done by the ALU; the control unit directs the other parts. | Арифметику выполняет АЛУ, а УУ управляет остальными частями. | Aritmetiku vykonáva ALU, riadiaca jednotka riadi ostatné časti.
- MISD is the most widespread class of modern computers. | MISD — самый распространённый класс современных компьютеров. | MISD je najrozšírenejšia trieda moderných počítačov.
> MISD is almost never used; MIMD is the most common. | MISD почти не встречается, чаще всего MIMD. | MISD sa takmer nepoužíva, najbežnejšia je MIMD.
?2 Why do modern processors have separate L1 caches for instructions and data? | Зачем в современных процессорах кэш L1 разделён на команды и данные? | Prečo majú moderné procesory oddelenú L1 cache pre inštrukcie a údaje?
* To fetch an instruction and access data in the same cycle | Чтобы за один такт выбирать команду и обращаться к данным | Aby v jednom takte načítali inštrukciu aj pristúpili k údajom
x To store the program permanently | Чтобы постоянно хранить программу | Aby bol program uložený natrvalo
x To make the main memory larger | Чтобы увеличить основную память | Aby sa zväčšila hlavná pamäť
x Because instructions are not binary data | Потому что команды не являются двоичными данными | Pretože inštrukcie nie sú binárne údaje
> It is the Harvard idea inside a von Neumann machine and it removes a structural hazard. | Это гарвардская идея внутри машины фон Неймана, она убирает структурный конфликт. | Je to harvardská myšlienka vo von Neumannovom stroji a odstraňuje štrukturálny hazard.
% Flynn class: | Класс по Флинну: | Trieda podľa Flynna:
= a | SISD
= b | SIMD
= c | MISD
= d | MIMD
@ a | Classic single-core processor without vector instructions | Классический одноядерный процессор без векторных команд | Klasický jednojadrový procesor bez vektorových inštrukcií
@ b | AVX instruction adding 8 pairs of numbers at once | Команда AVX, складывающая сразу 8 пар чисел | Inštrukcia AVX, ktorá naraz sčíta 8 dvojíc čísel
@ b | Vector processor | Векторный процессор | Vektorový procesor
@ c | Several units run different algorithms on the same input to detect faults | Несколько блоков разными алгоритмами обрабатывают один вход для поиска сбоев | Viac jednotiek rôznymi algoritmami spracúva ten istý vstup na odhalenie porúch
@ d | Cluster of servers | Кластер серверов | Klaster serverov
@ d | Eight-core processor running different processes | Восьмиядерный процессор с разными процессами | Osemjadrový procesor s rôznymi procesmi
`);

topic('a2', 'Data representation and arithmetic | Представление данных и арифметика | Zobrazenie informácií a aritmetika', String.raw`
h Number systems | Системы счисления | Číselné sústavy
p Every value in a computer is a string of bits. One hexadecimal digit is exactly 4 bits, one octal digit is 3 bits, so conversion is done by grouping. | Любое значение в компьютере — это строка битов. Одна шестнадцатеричная цифра равна ровно 4 битам, восьмеричная — 3 битам, поэтому перевод делают группировкой. | Každá hodnota v počítači je reťazec bitov. Jedna hexadecimálna číslica sú presne 4 bity, oktálová 3 bity, preto sa prevádza zoskupovaním.
c 1101 0110₂ = D6₁₆ = 13·16 + 6 = 214₁₀
h Two's complement | Дополнительный код | Dvojkový doplnok
p To write a negative number: write its absolute value, invert all bits, add 1. With n bits the range is −2ⁿ⁻¹ … 2ⁿ⁻¹−1. There is one zero, and subtraction becomes addition. | Чтобы записать отрицательное число: записать модуль, инвертировать все биты, прибавить 1. При n битах диапазон −2ⁿ⁻¹ … 2ⁿ⁻¹−1. Ноль один, а вычитание превращается в сложение. | Záporné číslo zapíšeme tak, že zapíšeme absolútnu hodnotu, invertujeme všetky bity a pripočítame 1. Pre n bitov je rozsah −2ⁿ⁻¹ … 2ⁿ⁻¹−1. Nula je len jedna a odčítanie sa zmení na sčítanie.
c  37      = 0010 0101
c invert   = 1101 1010
c add 1    = 1101 1011  →  −37
h Carry and overflow | Перенос и переполнение | Prenos a pretečenie
p <b>Carry (C)</b> signals an error for unsigned numbers. <b>Overflow (V)</b> signals an error for signed numbers: two operands of the same sign gave a result of the opposite sign. | <b>Перенос (C)</b> сообщает об ошибке для беззнаковых чисел. <b>Переполнение (V)</b> — для знаковых: сложили два числа одного знака, а результат другого знака. | <b>Prenos (C)</b> signalizuje chybu pri číslach bez znamienka. <b>Pretečenie (V)</b> pri číslach so znamienkom: dva operandy rovnakého znamienka dali výsledok opačného znamienka.
c 100 + 50 in 8 bits: 0110 0100 + 0011 0010 = 1001 0110 = −106,  V = 1, C = 0
h IEEE 754 floating point | Числа с плавающей точкой IEEE 754 | Pohyblivá rádová čiarka IEEE 754
d ieee
p Value = (−1)<sup>S</sup> · 1.M · 2<sup>E−127</sup> for single precision. The leading 1 is hidden (not stored). Double precision uses 1 + 11 + 52 bits and bias 1023. | Значение = (−1)<sup>S</sup> · 1.M · 2<sup>E−127</sup> для одинарной точности. Ведущая единица скрыта (не хранится). Двойная точность: 1 + 11 + 52 бита, смещение 1023. | Hodnota = (−1)<sup>S</sup> · 1.M · 2<sup>E−127</sup> pre jednoduchú presnosť. Vedúca jednotka je skrytá (neukladá sa). Dvojitá presnosť má 1 + 11 + 52 bitov a posun 1023.
c 6.5 = 110.1₂ = 1.101₂ · 2²  →  S = 0, E = 2 + 127 = 129 = 1000 0001, M = 1010…0
p Why 0.1 + 0.2 ≠ 0.3: 0.1 has an infinite binary expansion, so it is rounded. Compare floats with a tolerance, not with ==. | Почему 0.1 + 0.2 ≠ 0.3: у 0.1 бесконечная двоичная дробь, поэтому она округляется. Сравнивайте такие числа с допуском, а не через ==. | Prečo 0.1 + 0.2 ≠ 0.3: 0.1 má nekonečný binárny rozvoj, preto sa zaokrúhľuje. Porovnávajte s toleranciou, nie cez ==.
l E = 0, M = 0: zero. E = 255, M = 0: infinity. E = 255, M ≠ 0: NaN. | E = 0, M = 0: ноль. E = 255, M = 0: бесконечность. E = 255, M ≠ 0: NaN. | E = 0, M = 0: nula. E = 255, M = 0: nekonečno. E = 255, M ≠ 0: NaN.
l <b>Endianness</b>: little-endian stores the least significant byte at the lowest address. | <b>Порядок байтов</b>: little-endian хранит младший байт по меньшему адресу. | <b>Poradie bajtov</b>: little-endian ukladá najmenej významný bajt na najnižšiu adresu.
T Two's complement | Дополнительный код | Dvojkový doplnok | Signed code where the negative number is made by inverting the bits and adding 1 | Знаковый код, где отрицательное число получают инверсией битов и прибавлением 1 | Kód so znamienkom, kde záporné číslo vznikne inverziou bitov a pripočítaním 1
T Overflow | Переполнение | Pretečenie | The signed result does not fit into the given number of bits | Знаковый результат не помещается в заданное число битов | Výsledok so znamienkom sa nezmestí do daného počtu bitov
T Carry | Перенос | Prenos | A bit leaving the most significant position; an error for unsigned numbers | Бит, вышедший из старшего разряда; ошибка для беззнаковых чисел | Bit, ktorý vystúpi z najvyššieho rádu; chyba pri číslach bez znamienka
T Mantissa | Мантисса | Mantisa | The part of a floating-point number that holds the significant digits | Часть числа с плавающей точкой, хранящая значащие цифры | Časť čísla s pohyblivou čiarkou, ktorá nesie platné číslice
T Biased exponent | Смещённый порядок | Posunutý exponent | Exponent stored with a constant added so that it is never negative | Порядок, к которому прибавлена константа, чтобы он не был отрицательным | Exponent uložený s pripočítanou konštantou, aby nebol záporný
T Hidden bit | Скрытый бит | Skrytý bit | The leading 1 of a normalised number, which is not stored | Ведущая единица нормализованного числа, которая не хранится | Vedúca jednotka normalizovaného čísla, ktorá sa neukladá
T NaN | = | = | Special value for an undefined result such as 0/0 | Специальное значение для неопределённого результата, например 0/0 | Špeciálna hodnota pre nedefinovaný výsledok, napríklad 0/0
T Little-endian | = | = | The least significant byte is at the lowest address | Младший байт лежит по наименьшему адресу | Najmenej významný bajt je na najnižšej adrese
T Big-endian | = | = | The most significant byte is at the lowest address | Старший байт лежит по наименьшему адресу | Najvýznamnejší bajt je na najnižšej adrese
T BCD | = | = | Each decimal digit is stored in its own 4 bits | Каждая десятичная цифра хранится в своих 4 битах | Každá desiatková číslica je uložená vo vlastných 4 bitoch
+ One hexadecimal digit represents exactly four bits. | Одна шестнадцатеричная цифра соответствует ровно четырём битам. | Jedna hexadecimálna číslica zodpovedá presne štyrom bitom.
+ Two's complement has a single representation of zero. | В дополнительном коде у нуля одно представление. | Dvojkový doplnok má jediné zobrazenie nuly.
+ Adding two numbers with different signs never causes signed overflow. | Сложение двух чисел с разными знаками никогда не даёт знакового переполнения. | Súčet dvoch čísel s rôznymi znamienkami nikdy nespôsobí pretečenie.
+ The number 0.1 cannot be stored exactly in binary floating point. | Число 0.1 нельзя точно сохранить в двоичном формате с плавающей точкой. | Číslo 0.1 sa nedá presne uložiť v binárnej pohyblivej čiarke.
+ In single precision the exponent has 8 bits and bias 127. | В одинарной точности порядок занимает 8 битов, смещение 127. | V jednoduchej presnosti má exponent 8 bitov a posun 127.
+ An arithmetic shift right keeps the sign bit. | Арифметический сдвиг вправо сохраняет знаковый бит. | Aritmetický posun doprava zachováva znamienkový bit.
+ Shifting an unsigned number left by one bit doubles it unless a bit is lost. | Сдвиг беззнакового числа влево на бит удваивает его, если бит не потерян. | Posun čísla bez znamienka o bit doľava ho zdvojnásobí, ak sa bit nestratí.
- Eight bits in two's complement cover the range −128 to 128. | Восемь битов в дополнительном коде покрывают диапазон от −128 до 128. | Osem bitov v dvojkovom doplnku pokrýva rozsah −128 až 128.
> The range is −128 to 127. | Диапазон от −128 до 127. | Rozsah je −128 až 127.
- A carry out of the top bit always means signed overflow. | Перенос из старшего бита всегда означает знаковое переполнение. | Prenos z najvyššieho bitu vždy znamená pretečenie so znamienkom.
> Carry concerns unsigned numbers; −1 + 1 gives a carry but no overflow. | Перенос важен для беззнаковых: −1 + 1 даёт перенос без переполнения. | Prenos sa týka čísel bez znamienka; −1 + 1 dá prenos bez pretečenia.
- Double precision has 32 bits. | Двойная точность занимает 32 бита. | Dvojitá presnosť má 32 bitov.
> Double has 64 bits; single has 32. | Двойная — 64 бита, одинарная — 32. | Dvojitá má 64 bitov, jednoduchá 32.
- The hidden bit is stored as the first bit of the mantissa. | Скрытый бит хранится как первый бит мантиссы. | Skrytý bit je uložený ako prvý bit mantisy.
> It is implied and not stored, which gives one extra bit of precision. | Он подразумевается и не хранится, это даёт лишний бит точности. | Je implicitný a neukladá sa, čím získame bit presnosti navyše.
- Floating-point addition is always associative. | Сложение чисел с плавающей точкой всегда ассоциативно. | Sčítanie v pohyblivej čiarke je vždy asociatívne.
> Rounding makes (a+b)+c and a+(b+c) differ. | Из-за округления (a+b)+c и a+(b+c) могут отличаться. | Pre zaokrúhľovanie sa (a+b)+c a a+(b+c) môžu líšiť.
- To negate a number in two's complement it is enough to flip the sign bit. | Чтобы сменить знак в дополнительном коде, достаточно изменить знаковый бит. | Na zmenu znamienka v dvojkovom doplnku stačí zmeniť znamienkový bit.
> All bits are inverted and 1 is added. | Нужно инвертировать все биты и прибавить 1. | Invertujú sa všetky bity a pripočíta sa 1.
?2 The 32-bit number 0x12345678 is stored at address 100 in little-endian. Which byte is at address 100? | Число 0x12345678 хранится с адреса 100 в little-endian. Какой байт лежит по адресу 100? | Číslo 0x12345678 je uložené od adresy 100 v little-endian. Ktorý bajt je na adrese 100?
* 0x78
x 0x12
x 0x34
x 0x56
> Little-endian puts the least significant byte first. | Little-endian кладёт первым младший байт. | Little-endian dáva prvý najmenej významný bajt.
?1 How should two floating-point results be compared? | Как правильно сравнивать два результата с плавающей точкой? | Ako správne porovnať dva výsledky v pohyblivej čiarke?
* Check that the difference is smaller than a tolerance | Проверить, что разность меньше допуска | Overiť, že rozdiel je menší než tolerancia
x Use the == operator | Использовать оператор == | Použiť operátor ==
x Compare only the signs | Сравнить только знаки | Porovnať iba znamienka
x Convert both to integers | Перевести оба в целые | Previesť obe na celé čísla
`);

topic('a3', 'Processor organisation | Организация процессора | Štruktúrna organizácia procesora', String.raw`
h Parts of the processor | Части процессора | Časti procesora
l <b>ALU</b>: arithmetic and logic operations. | <b>АЛУ</b>: арифметика и логика. | <b>ALU</b>: aritmetické a logické operácie.
l <b>Control unit</b>: decodes instructions and sends control signals; hardwired or microprogrammed. | <b>УУ</b>: декодирует команды и выдаёт управляющие сигналы; аппаратное или микропрограммное. | <b>Riadiaca jednotka</b>: dekóduje inštrukcie a vysiela riadiace signály; obvodová alebo mikroprogramová.
l <b>Registers</b>: PC (address of the next instruction), IR (current instruction), MAR and MDR (memory address and data), SP (top of the stack), flags Z, N, C, V. | <b>Регистры</b>: PC (адрес следующей команды), IR (текущая команда), MAR и MDR (адрес и данные памяти), SP (вершина стека), флаги Z, N, C, V. | <b>Registre</b>: PC (adresa ďalšej inštrukcie), IR (aktuálna inštrukcia), MAR a MDR (adresa a údaj pamäte), SP (vrchol zásobníka), príznaky Z, N, C, V.
h Instruction cycle | Цикл команды | Inštrukčný cyklus
d cycle
c Fetch:  MAR ← PC;  MDR ← memory[MAR];  IR ← MDR;  PC ← PC + instruction length
h Pipeline | Конвейер | Zreťazené spracovanie (pipeline)
p Stages work on different instructions at the same time: IF, ID, EX, MEM, WB. The latency of one instruction does not improve, the <b>throughput</b> does. With k stages and n instructions an ideal pipeline needs <b>k + n − 1</b> cycles. | Стадии одновременно обрабатывают разные команды: IF, ID, EX, MEM, WB. Задержка одной команды не уменьшается, растёт <b>пропускная способность</b>. При k стадиях и n командах идеальный конвейер требует <b>k + n − 1</b> тактов. | Stupne naraz spracúvajú rôzne inštrukcie: IF, ID, EX, MEM, WB. Latencia jednej inštrukcie sa nezlepší, rastie <b>priepustnosť</b>. Pri k stupňoch a n inštrukciách potrebuje ideálna pipeline <b>k + n − 1</b> taktov.
d pipeline
th Hazard ; Cause ; Solution | Конфликт ; Причина ; Решение | Hazard ; Príčina ; Riešenie
tr Structural ; two instructions need the same unit ; more units, split cache | Структурный ; двум командам нужен один блок ; больше блоков, раздельный кэш | Štrukturálny ; dve inštrukcie chcú tú istú jednotku ; viac jednotiek, delená cache
tr Data ; the result is not ready yet ; forwarding, stall | По данным ; результат ещё не готов ; пересылка (forwarding), пауза | Dátový ; výsledok ešte nie je hotový ; forwarding, pozastavenie
tr Control ; a branch changes the PC ; branch prediction | По управлению ; переход меняет PC ; предсказание переходов | Riadiaci ; skok mení PC ; predikcia skokov
p Data dependences: <b>RAW</b> (read after write, a true dependence), <b>WAR</b> and <b>WAW</b> (name dependences, removed by register renaming). | Зависимости по данным: <b>RAW</b> (чтение после записи, настоящая), <b>WAR</b> и <b>WAW</b> (по имени, снимаются переименованием регистров). | Dátové závislosti: <b>RAW</b> (čítanie po zápise, skutočná), <b>WAR</b> a <b>WAW</b> (menné, odstráni ich premenovanie registrov).
h RISC and CISC | RISC и CISC | RISC a CISC
th Property ; RISC ; CISC | Свойство ; RISC ; CISC | Vlastnosť ; RISC ; CISC
tr Instructions ; few, simple, fixed length ; many, complex, variable length | Команды ; мало, простые, одной длины ; много, сложные, разной длины | Inštrukcie ; málo, jednoduché, pevná dĺžka ; veľa, zložité, premenlivá dĺžka
tr Memory access ; load and store only ; many instructions | Доступ к памяти ; только load и store ; многие команды | Prístup do pamäte ; iba load a store ; mnohé inštrukcie
tr Example ; ARM, RISC-V, MIPS ; x86 | Пример ; ARM, RISC-V, MIPS ; x86 | Príklad ; ARM, RISC-V, MIPS ; x86
T Program counter (PC) | Счётчик команд (PC) | Počítadlo inštrukcií (PC) | Holds the address of the next instruction | Хранит адрес следующей команды | Obsahuje adresu nasledujúcej inštrukcie
T Instruction register (IR) | Регистр команды (IR) | Register inštrukcie (IR) | Holds the instruction being decoded and executed | Хранит команду, которая сейчас декодируется и выполняется | Obsahuje práve dekódovanú a vykonávanú inštrukciu
T ALU | АЛУ | ALU | Performs arithmetic and logic operations | Выполняет арифметические и логические операции | Vykonáva aritmetické a logické operácie
T Control unit | Устройство управления | Riadiaca jednotka | Decodes the instruction and generates control signals | Декодирует команду и вырабатывает управляющие сигналы | Dekóduje inštrukciu a generuje riadiace signály
T Pipelining | Конвейерная обработка | Zreťazené spracovanie | Overlapping the stages of several instructions | Совмещение во времени стадий нескольких команд | Prekrývanie fáz viacerých inštrukcií
T Forwarding | Пересылка (forwarding) | Forwarding (preposielanie) | Passing an ALU result directly to the next instruction before it is written to a register | Передача результата АЛУ следующей команде до записи в регистр | Odovzdanie výsledku ALU ďalšej inštrukcii pred zápisom do registra
T Branch prediction | Предсказание переходов | Predikcia skokov | Guessing the outcome of a branch so the pipeline does not wait | Угадывание исхода перехода, чтобы конвейер не ждал | Odhad výsledku skoku, aby pipeline nečakala
T Superscalar processor | Суперскалярный процессор | Superskalárny procesor | Can start more than one instruction per cycle | Может запускать более одной команды за такт | Dokáže spustiť viac ako jednu inštrukciu za takt
T Stack pointer (SP) | Указатель стека (SP) | Ukazovateľ zásobníka (SP) | Holds the address of the top of the stack | Хранит адрес вершины стека | Obsahuje adresu vrcholu zásobníka
T Immediate addressing | Непосредственная адресация | Bezprostredné adresovanie | The operand is part of the instruction itself | Операнд находится прямо в команде | Operand je priamo súčasťou inštrukcie
T Register indirect addressing | Косвенная регистровая адресация | Nepriame registrové adresovanie | The register holds the memory address of the operand | Регистр содержит адрес операнда в памяти | Register obsahuje adresu operandu v pamäti
+ A pipeline increases throughput, not the speed of a single instruction. | Конвейер повышает пропускную способность, а не скорость одной команды. | Pipeline zvyšuje priepustnosť, nie rýchlosť jednej inštrukcie.
+ In a RISC processor only load and store instructions access memory. | В RISC-процессоре к памяти обращаются только команды load и store. | V procesore RISC pristupujú do pamäte iba inštrukcie load a store.
+ RAW is a true data dependence. | RAW — настоящая зависимость по данным. | RAW je skutočná dátová závislosť.
+ Register renaming removes WAR and WAW hazards. | Переименование регистров устраняет конфликты WAR и WAW. | Premenovanie registrov odstraňuje hazardy WAR a WAW.
+ A wrong branch prediction forces the pipeline to discard instructions. | При ошибке предсказания перехода конвейер отбрасывает команды. | Pri nesprávnej predikcii skoku musí pipeline zahodiť inštrukcie.
+ The first phase of the instruction cycle is fetch. | Первая фаза цикла команды — выборка. | Prvou fázou inštrukčného cyklu je načítanie (fetch).
- The program counter stores the result of the last operation. | Счётчик команд хранит результат последней операции. | Počítadlo inštrukcií uchováva výsledok poslednej operácie.
> It stores the address of the next instruction. | Он хранит адрес следующей команды. | Uchováva adresu ďalšej inštrukcie.
- CISC instructions always have a fixed length. | Команды CISC всегда имеют фиксированную длину. | Inštrukcie CISC majú vždy pevnú dĺžku.
> Fixed length is typical of RISC; CISC length varies. | Фиксированная длина типична для RISC, в CISC она разная. | Pevná dĺžka je typická pre RISC, pri CISC sa mení.
- A control hazard occurs when two instructions need the same unit. | Конфликт по управлению возникает, когда двум командам нужен один блок. | Riadiaci hazard vzniká, keď dve inštrukcie potrebujú tú istú jednotku.
> That is a structural hazard; control hazards come from branches. | Это структурный конфликт; конфликт по управлению вызван переходами. | To je štrukturálny hazard; riadiaci spôsobujú skoky.
- A pipeline with k stages is always exactly k times faster. | Конвейер из k стадий всегда ровно в k раз быстрее. | Pipeline s k stupňami je vždy presne k-krát rýchlejšia.
> k is only the ideal limit; hazards and filling the pipeline reduce it. | k — только идеальный предел: мешают конфликты и заполнение конвейера. | k je iba ideálna hranica; znižujú ju hazardy a plnenie.
- Forwarding solves control hazards. | Пересылка (forwarding) решает конфликты по управлению. | Forwarding rieši riadiace hazardy.
> It solves RAW data hazards. | Она решает конфликты по данным типа RAW. | Rieši dátové hazardy typu RAW.
- Registers are slower than cache memory. | Регистры медленнее кэш-памяти. | Registre sú pomalšie než pamäť cache.
> Registers are the fastest storage. | Регистры — самая быстрая память. | Registre sú najrýchlejšia pamäť.
?2 An instruction uses the value that the previous LOAD reads from memory (5-stage pipeline with forwarding). What happens? | Команда использует значение, которое предыдущая LOAD читает из памяти (5 стадий, forwarding есть). Что произойдёт? | Inštrukcia používa hodnotu, ktorú predchádzajúca LOAD číta z pamäte (5 stupňov, s forwardingom). Čo nastane?
* One stall cycle is still needed | Всё равно нужен один такт ожидания | Stále je potrebný jeden čakací takt
x No stall, forwarding solves it fully | Ожидания нет, forwarding решает всё | Žiadne čakanie, forwarding to vyrieši úplne
x The pipeline is flushed | Конвейер полностью очищается | Pipeline sa vyprázdni
x A structural hazard occurs | Возникает структурный конфликт | Vznikne štrukturálny hazard
> The data is known only after MEM, while the next instruction needs it at the start of EX (load-use hazard). | Данные появляются только после MEM, а следующей команде они нужны в начале EX (load-use). | Údaj je známy až po MEM, no ďalšia inštrukcia ho potrebuje na začiatku EX (load-use hazard).
% RISC or CISC? | RISC или CISC? | RISC alebo CISC?
= r | RISC
= c | CISC
@ r | Fixed instruction length | Фиксированная длина команды | Pevná dĺžka inštrukcie
@ r | Memory is accessed only by load and store | К памяти обращаются только load и store | Do pamäte pristupujú iba load a store
@ r | ARM, RISC-V, MIPS
@ r | Large set of general-purpose registers | Много регистров общего назначения | Veľa univerzálnych registrov
@ c | x86
@ c | Variable instruction length | Переменная длина команды | Premenlivá dĺžka inštrukcie
@ c | One instruction can read memory, compute and write back | Одна команда может читать память, считать и записывать обратно | Jedna inštrukcia môže čítať pamäť, počítať a zapísať späť
@ c | Many complex addressing modes | Много сложных способов адресации | Veľa zložitých spôsobov adresovania
`);

topic('a4', 'Memory, management and protection | Память, управление и защита | Pamäťový podsystém a ochrana pamäte', String.raw`
h Memory hierarchy | Иерархия памяти | Pamäťová hierarchia
d hierarchy
p The hierarchy works because of <b>locality</b>. Temporal: recently used data will be used again. Spatial: neighbouring data will be used soon. | Иерархия работает благодаря <b>локальности</b>. Временная: недавно использованное понадобится снова. Пространственная: скоро понадобятся соседние данные. | Hierarchia funguje vďaka <b>lokalite</b>. Časová: nedávno použité údaje sa použijú znova. Priestorová: čoskoro sa použijú susedné údaje.
h Cache | Кэш | Cache
p The address is split into <b>tag + index + offset</b>. The offset selects the byte in the block, the index selects the set, the tag is compared. | Адрес делится на <b>тег + индекс + смещение</b>. Смещение выбирает байт в блоке, индекс — набор, тег сравнивается. | Adresa sa delí na <b>tag + index + offset</b>. Offset vyberá bajt v bloku, index množinu a tag sa porovnáva.
l <b>Direct mapped</b>: a block has one possible place. Simple, but many conflicts. | <b>Прямое отображение</b>: у блока одно возможное место. Просто, но много конфликтов. | <b>Priame mapovanie</b>: blok má jediné možné miesto. Jednoduché, ale veľa konfliktov.
l <b>Set associative</b>: n places in one set. | <b>Множественно-ассоциативный</b>: n мест в одном наборе. | <b>Množinovo asociatívna</b>: n miest v jednej množine.
l <b>Fully associative</b>: any place; expensive to search. | <b>Полностью ассоциативный</b>: любое место; дорогой поиск. | <b>Plne asociatívna</b>: ľubovoľné miesto; drahé hľadanie.
c AMAT = hit time + miss rate × miss penalty
c Example: 1 ns + 5 % × 100 ns = 6 ns
p <b>Write-through</b> writes to cache and memory at once. <b>Write-back</b> writes memory only when the changed (dirty) block is evicted. | <b>Write-through</b> пишет сразу в кэш и память. <b>Write-back</b> пишет в память только при вытеснении изменённого (dirty) блока. | <b>Write-through</b> zapisuje naraz do cache aj pamäte. <b>Write-back</b> zapíše do pamäte až pri vyradení zmeneného (dirty) bloku.
h Virtual memory | Виртуальная память | Virtuálna pamäť
p Each process has its own address space. It is split into <b>pages</b>, physical memory into <b>frames</b> of the same size. The page table maps page → frame. The TLB caches recent translations. | У каждого процесса своё адресное пространство. Оно делится на <b>страницы</b>, физическая память — на <b>кадры</b> того же размера. Таблица страниц переводит страницу в кадр, TLB кэширует последние переводы. | Každý proces má vlastný adresný priestor. Delí sa na <b>stránky</b>, fyzická pamäť na <b>rámce</b> rovnakej veľkosti. Tabuľka stránok mapuje stránku na rámec, TLB si pamätá posledné preklady.
d paging
l Page fault: the page is not in memory; the OS loads it from disk and the instruction is restarted. | Page fault: страницы нет в памяти; ОС загружает её с диска, и команда выполняется заново. | Výpadok stránky: stránka nie je v pamäti; OS ju načíta z disku a inštrukcia sa zopakuje.
l Replacement: FIFO, LRU, OPT. FIFO can have more faults with more frames (Bélády's anomaly). | Замещение: FIFO, LRU, OPT. У FIFO при большем числе кадров может быть больше промахов (аномалия Белади). | Náhrada: FIFO, LRU, OPT. FIFO môže mať pri viac rámcoch viac výpadkov (Béládyho anomália).
l Protection: access rights (read, write, execute) and user/kernel bit in the page table entry. Breaking them raises an exception. | Защита: права (чтение, запись, исполнение) и бит user/kernel в записи таблицы страниц. Нарушение вызывает исключение. | Ochrana: práva (čítanie, zápis, vykonanie) a bit user/kernel v zázname tabuľky stránok. Porušenie vyvolá výnimku.
l Paging suffers from internal fragmentation, segmentation from external. | Страничная память страдает от внутренней фрагментации, сегментная — от внешней. | Stránkovanie trpí vnútornou fragmentáciou, segmentácia vonkajšou.
T Cache memory | Кэш-память | Pamäť cache | Small fast memory between the processor and main memory | Маленькая быстрая память между процессором и основной памятью | Malá rýchla pamäť medzi procesorom a hlavnou pamäťou
T Temporal locality | Временная локальность | Časová lokalita | Recently used data will probably be used again soon | Недавно использованные данные, вероятно, скоро понадобятся снова | Nedávno použité údaje sa pravdepodobne čoskoro použijú znova
T Spatial locality | Пространственная локальность | Priestorová lokalita | Data next to the used address will probably be needed | Вероятно, понадобятся данные рядом с использованным адресом | Pravdepodobne budú potrebné údaje v okolí použitej adresy
T TLB | = | = | Cache of recent virtual-to-physical address translations | Кэш последних переводов виртуальных адресов в физические | Cache posledných prekladov virtuálnych adries na fyzické
T Page table | Таблица страниц | Tabuľka stránok | Maps virtual pages to physical frames | Отображает виртуальные страницы на физические кадры | Mapuje virtuálne stránky na fyzické rámce
T Page fault | Страничный сбой (page fault) | Výpadok stránky | Access to a page that is not in main memory | Обращение к странице, которой нет в основной памяти | Prístup na stránku, ktorá nie je v hlavnej pamäti
T Write-back | = | = | Memory is updated only when the changed cache block is evicted | Память обновляется только при вытеснении изменённого блока кэша | Pamäť sa aktualizuje až pri vyradení zmeneného bloku cache
T Write-through | = | = | Every write goes to cache and memory at once | Каждая запись идёт сразу в кэш и в память | Každý zápis ide naraz do cache aj do pamäte
T Thrashing | Пробуксовка (thrashing) | Zahltenie (thrashing) | The system spends most time swapping pages instead of working | Система тратит время в основном на подкачку страниц, а не на работу | Systém trávi väčšinu času výmenou stránok namiesto práce
T MMU | = | = | Hardware unit that translates addresses and checks access rights | Аппаратный блок, который переводит адреса и проверяет права | Hardvérová jednotka, ktorá prekladá adresy a kontroluje práva
T Internal fragmentation | Внутренняя фрагментация | Vnútorná fragmentácia | Unused space inside an allocated block | Неиспользуемое место внутри выделенного блока | Nevyužité miesto vnútri prideleného bloku
+ The TLB is a cache for page table entries. | TLB — это кэш записей таблицы страниц. | TLB je cache pre záznamy tabuľky stránok.
+ The page offset is not changed by address translation. | Смещение внутри страницы при переводе адреса не меняется. | Offset v stránke sa pri preklade adresy nemení.
+ In a direct-mapped cache each block has exactly one possible place. | В кэше прямого отображения у каждого блока ровно одно возможное место. | V priamo mapovanej cache má každý blok práve jedno možné miesto.
+ SRAM is faster and more expensive per bit than DRAM. | SRAM быстрее и дороже за бит, чем DRAM. | SRAM je rýchlejšia a drahšia na bit než DRAM.
+ A write-back cache needs a dirty bit. | Кэшу write-back нужен бит изменения (dirty). | Cache typu write-back potrebuje dirty bit.
+ Virtual memory isolates processes from one another. | Виртуальная память изолирует процессы друг от друга. | Virtuálna pamäť navzájom izoluje procesy.
- DRAM keeps its content without refresh. | DRAM хранит содержимое без регенерации. | DRAM si uchová obsah bez obnovovania.
> DRAM cells are capacitors and must be refreshed; SRAM does not need it. | Ячейки DRAM — конденсаторы, их нужно обновлять; SRAM это не нужно. | Bunky DRAM sú kondenzátory a treba ich obnovovať; SRAM nie.
- A page fault always means a bug in the program. | Page fault всегда означает ошибку в программе. | Výpadok stránky vždy znamená chybu v programe.
> Usually the page is just on disk and the OS loads it. | Обычно страница просто на диске, и ОС её загрузит. | Stránka je zvyčajne len na disku a OS ju načíta.
- Adding frames always lowers the number of faults with FIFO. | Больше кадров при FIFO всегда уменьшает число страничных сбоев. | Viac rámcov pri FIFO vždy zníži počet výpadkov.
> Bélády's anomaly: FIFO may have more faults. | Аномалия Белади: у FIFO сбоев может стать больше. | Béládyho anomália: FIFO môže mať viac výpadkov.
- The cache index is compared with the stored tag. | Индекс кэша сравнивается с сохранённым тегом. | Index cache sa porovnáva s uloženým tagom.
> The index selects the set; the tag from the address is compared. | Индекс выбирает набор, а сравнивается тег из адреса. | Index vyberá množinu, porovnáva sa tag z adresy.
- OPT is the usual replacement algorithm in real systems. | OPT — обычный алгоритм замещения в реальных системах. | OPT je bežný náhradný algoritmus v reálnych systémoch.
> OPT needs knowledge of the future; it is only a reference. | OPT требует знания будущего, это только эталон. | OPT vyžaduje znalosť budúcnosti, slúži len na porovnanie.
- Paging causes external fragmentation. | Страничная организация вызывает внешнюю фрагментацию. | Stránkovanie spôsobuje vonkajšiu fragmentáciu.
> Paging causes internal fragmentation; external belongs to segmentation. | Страницы дают внутреннюю фрагментацию, внешняя — у сегментации. | Stránkovanie spôsobuje vnútornú, vonkajšia patrí segmentácii.
?2 A program reads a large matrix by columns, while the matrix is stored by rows. What happens? | Программа читает большую матрицу по столбцам, а хранится она по строкам. Что произойдёт? | Program číta veľkú maticu po stĺpcoch, no uložená je po riadkoch. Čo nastane?
* More cache misses because spatial locality is poor | Больше промахов кэша из-за плохой пространственной локальности | Viac výpadkov cache pre slabú priestorovú lokalitu
x Nothing, the order has no effect | Ничего, порядок не влияет | Nič, poradie nemá vplyv
x Fewer cache misses | Меньше промахов кэша | Menej výpadkov cache
x A protection error | Ошибка защиты памяти | Chyba ochrany pamäte
> Each step jumps to a different cache block. | Каждый шаг попадает в другой блок кэша. | Každý krok skočí do iného bloku cache.
`);

topic('a5', 'Input/output and interfaces | Ввод-вывод и интерфейсы | Vstupno-výstupný podsystém a rozhrania', String.raw`
h Three ways to transfer data | Три способа обмена | Tri spôsoby prenosu
p A device is connected through a <b>controller</b> with data, status and control registers. The processor reaches them by memory-mapped I/O (ordinary addresses) or by isolated I/O (special instructions IN and OUT). | Устройство подключено через <b>контроллер</b> с регистрами данных, состояния и управления. Процессор обращается к ним через память (обычные адреса) или через порты (специальные команды IN и OUT). | Zariadenie je pripojené cez <b>radič</b> s dátovým, stavovým a riadiacim registrom. Procesor k nim pristupuje cez pamäťovo mapované V/V (bežné adresy) alebo izolované V/V (inštrukcie IN a OUT).
th Method ; Who moves the data ; Good for | Способ ; Кто переносит данные ; Когда хорош | Metóda ; Kto prenáša údaje ; Vhodná pre
tr Polling ; CPU, waits in a loop ; very simple or very fast devices | Опрос (polling) ; процессор, ждёт в цикле ; очень простые или очень быстрые устройства | Programové V/V (polling) ; CPU, čaká v slučke ; veľmi jednoduché alebo veľmi rýchle zariadenia
tr Interrupts ; CPU, after a request ; slow, irregular events (keyboard) | Прерывания ; процессор, по запросу ; медленные редкие события (клавиатура) | Prerušenia ; CPU, po žiadosti ; pomalé, nepravidelné udalosti (klávesnica)
tr DMA ; DMA controller ; large blocks (disk, network) | DMA ; контроллер DMA ; большие блоки (диск, сеть) | DMA ; radič DMA ; veľké bloky (disk, sieť)
d dma
p DMA: the CPU gives the controller the memory address, the count and the direction, then does other work. The controller takes the bus (cycle stealing or burst mode) and raises <b>one interrupt</b> at the end of the block. | DMA: процессор сообщает контроллеру адрес памяти, количество и направление и занимается другим. Контроллер забирает шину (захват цикла или пакетный режим) и в конце блока посылает <b>одно прерывание</b>. | DMA: CPU zadá radiču adresu pamäte, počet a smer a potom robí niečo iné. Radič preberá zbernicu (kradnutie cyklov alebo dávkový režim) a na konci bloku vyvolá <b>jedno prerušenie</b>.
h Interfaces | Интерфейсы | Rozhrania
l <b>USB</b>: serial, a tree with one host, hot plug, power for devices. Transfers: control, bulk, interrupt, isochronous. | <b>USB</b>: последовательный, дерево с одним хостом, горячее подключение, питание устройств. Передачи: control, bulk, interrupt, isochronous. | <b>USB</b>: sériové, strom s jedným hostiteľom, pripojenie za chodu, napájanie. Prenosy: control, bulk, interrupt, isochronous.
l <b>PCI Express</b>: serial point-to-point lanes ×1 to ×16, full duplex; graphics cards, NVMe. | <b>PCI Express</b>: последовательные линии «точка-точка» ×1–×16, полный дуплекс; видеокарты, NVMe. | <b>PCI Express</b>: sériové dvojbodové linky ×1 až ×16, plný duplex; grafické karty, NVMe.
l <b>SATA</b>: disks. <b>I²C, SPI, UART</b>: chips and sensors in embedded systems. | <b>SATA</b>: диски. <b>I²C, SPI, UART</b>: микросхемы и датчики во встроенных системах. | <b>SATA</b>: disky. <b>I²C, SPI, UART</b>: obvody a senzory vo vnorených systémoch.
c Parallel bus throughput = width in bytes × frequency × transfers per cycle
c Disk: average rotational delay = half a turn = 0.5 × 60000 / rpm  [ms]
T Polling | Опрос (polling) | Programové dopytovanie (polling) | The processor repeatedly checks the status register of a device | Процессор в цикле проверяет регистр состояния устройства | Procesor opakovane kontroluje stavový register zariadenia
T DMA | = | = | A controller moves blocks between a device and memory without the CPU | Контроллер переносит блоки между устройством и памятью без процессора | Radič prenáša bloky medzi zariadením a pamäťou bez účasti CPU
T Interrupt-driven I/O | Ввод-вывод по прерываниям | V/V riadené prerušením | The device announces that it is ready and the CPU then moves the data | Устройство сообщает о готовности, и данные переносит процессор | Zariadenie ohlási pripravenosť a údaje potom prenesie CPU
T Memory-mapped I/O | Ввод-вывод, отображённый в память | Pamäťovo mapované V/V | Device registers are accessed with ordinary memory addresses | К регистрам устройств обращаются по обычным адресам памяти | K registrom zariadení sa pristupuje cez bežné adresy pamäte
T Isolated I/O | Изолированный ввод-вывод (порты) | Izolované V/V | Separate address space for devices and special IN and OUT instructions | Отдельное адресное пространство устройств и команды IN и OUT | Samostatný adresný priestor zariadení a inštrukcie IN a OUT
T Cycle stealing | Захват цикла | Kradnutie cyklov | The DMA controller takes the bus for single transfers between CPU accesses | Контроллер DMA берёт шину на отдельные пересылки между обращениями процессора | Radič DMA si berie zbernicu na jednotlivé prenosy medzi prístupmi CPU
T USB | = | = | Serial interface with one host, hot plug and power supply for devices | Последовательный интерфейс с одним хостом, горячим подключением и питанием | Sériové rozhranie s jedným hostiteľom, pripojením za chodu a napájaním
T PCI Express | = | = | Serial point-to-point interface made of lanes, used for graphics cards | Последовательный интерфейс «точка-точка» из линий, для видеокарт | Sériové dvojbodové rozhranie z liniek, používané pre grafické karty
T Device driver | Драйвер устройства | Ovládač zariadenia | Software through which the operating system controls a particular device | Программа, через которую ОС управляет конкретным устройством | Softvér, cez ktorý operačný systém riadi konkrétne zariadenie
T SPI | = | = | Synchronous serial bus with a clock and a select line for each device | Синхронная последовательная шина с тактом и линией выбора для каждого устройства | Synchrónna sériová zbernica s hodinami a výberovým vodičom pre každé zariadenie
+ With DMA, the processor is interrupted once per block rather than once per word. | При DMA процессор прерывается один раз на блок, а не на каждое слово. | Pri DMA je procesor prerušený raz za blok, nie pri každom slove.
+ Polling wastes processor time when the device is slow. | Опрос тратит время процессора, если устройство медленное. | Polling plytvá časom procesora, keď je zariadenie pomalé.
+ PCI Express uses serial point-to-point links. | PCI Express использует последовательные соединения «точка-точка». | PCI Express používa sériové dvojbodové spojenia.
+ On a USB bus communication is directed by the host. | На шине USB обменом управляет хост. | Na zbernici USB riadi komunikáciu hostiteľ.
+ The processor must set up the address and size before a DMA transfer. | Перед передачей DMA процессор задаёт адрес и размер. | Pred prenosom DMA musí procesor nastaviť adresu a veľkosť.
+ Isochronous USB transfers suit audio and video. | Изохронные передачи USB подходят для звука и видео. | Izochrónne prenosy USB sú vhodné pre zvuk a video.
- With DMA, every byte passes through the processor registers. | При DMA каждый байт проходит через регистры процессора. | Pri DMA prechádza každý bajt cez registre procesora.
> The DMA controller moves data directly between device and memory. | Контроллер DMA переносит данные напрямую между устройством и памятью. | Radič DMA prenáša údaje priamo medzi zariadením a pamäťou.
- DMA is the best choice for one byte from a keyboard. | DMA лучше всего подходит для одного байта с клавиатуры. | DMA je najlepšie pre jeden bajt z klávesnice.
> Setting up DMA costs more than the transfer; use an interrupt. | Настройка DMA дороже самой передачи, нужно прерывание. | Nastavenie DMA stojí viac než prenos, vhodné je prerušenie.
- Memory-mapped I/O requires special IN and OUT instructions. | Ввод-вывод, отображённый в память, требует команд IN и OUT. | Pamäťovo mapované V/V vyžaduje inštrukcie IN a OUT.
> Those belong to isolated I/O; here ordinary load/store is enough. | Они нужны изолированному вводу-выводу, здесь хватает load/store. | Tie patria izolovanému V/V; tu stačí bežné load/store.
- USB is a parallel bus. | USB — параллельная шина. | USB je paralelná zbernica.
> USB stands for Universal Serial Bus. | USB расшифровывается как Universal Serial Bus. | USB znamená Universal Serial Bus.
- DMA works without any use of the system bus. | DMA работает, не используя системную шину. | DMA pracuje bez použitia systémovej zbernice.
> It takes over the bus and can slow the CPU down. | DMA занимает шину и может тормозить процессор. | DMA preberá zbernicu a môže spomaliť CPU.
- With polling, the device tells the processor that it is ready. | При опросе устройство само сообщает процессору о готовности. | Pri pollingu zariadenie samo oznámi procesoru, že je pripravené.
> The CPU asks; the device announces itself only with interrupts. | Спрашивает процессор, а само устройство сообщает при прерываниях. | Pýta sa CPU; samo sa zariadenie ohlási pri prerušeniach.
% The best I/O method: | Лучший способ ввода-вывода: | Najvhodnejšia metóda V/V:
= p | Polling | Опрос (polling) | Polling
= i | Interrupts | Прерывания | Prerušenia
= d | DMA
@ d | Reading a 100 MB file from a disk | Чтение файла 100 МБ с диска | Čítanie 100 MB súboru z disku
@ d | Receiving a continuous fast stream from a network card | Приём быстрого непрерывного потока с сетевой карты | Príjem rýchleho súvislého toku zo sieťovej karty
@ i | Key press on a keyboard | Нажатие клавиши на клавиатуре | Stlačenie klávesu
@ i | Rare signal from an alarm sensor while the CPU does other work | Редкий сигнал датчика тревоги, пока процессор занят другим | Zriedkavý signál senzora alarmu, kým CPU robí inú prácu
@ p | A tiny microcontroller that has nothing to do but wait for one ready bit | Простейший микроконтроллер, который только ждёт один бит готовности | Malý mikrokontrolér, ktorý len čaká na jeden bit pripravenosti
@ p | The device will be ready within a few clock cycles | Устройство будет готово через несколько тактов | Zariadenie bude pripravené o niekoľko taktov
`);

topic('a6', 'Interrupts | Прерывания | Prerušovací podsystém', String.raw`
h What an interrupt is | Что такое прерывание | Čo je prerušenie
p An interrupt temporarily stops the running program so that the processor can serve an event, and then the program continues as if nothing had happened. | Прерывание временно останавливает программу, чтобы процессор обработал событие, после чего программа продолжается как ни в чём не бывало. | Prerušenie dočasne zastaví program, aby procesor obslúžil udalosť, a potom program pokračuje, akoby sa nič nestalo.
th Type ; Source ; Example | Тип ; Источник ; Пример | Typ ; Zdroj ; Príklad
tr Hardware (external) ; device, asynchronous ; timer, keyboard, disk | Аппаратное (внешнее) ; устройство, асинхронно ; таймер, клавиатура, диск | Hardvérové (vonkajšie) ; zariadenie, asynchrónne ; časovač, klávesnica, disk
tr Software (trap) ; an instruction ; system call | Программное (trap) ; команда ; системный вызов | Softvérové (trap) ; inštrukcia ; systémové volanie
tr Exception ; an error while executing ; division by zero, page fault | Исключение ; ошибка при выполнении ; деление на ноль, page fault | Výnimka ; chyba pri vykonávaní ; delenie nulou, výpadok stránky
h From the request to the return | От запроса до возврата | Od žiadosti po návrat
d interrupt
l 1. The device raises IRQ; the interrupt controller compares priorities. | 1. Устройство выставляет IRQ, контроллер сравнивает приоритеты. | 1. Zariadenie vyvolá IRQ, radič prerušení porovná priority.
l 2. The CPU <b>finishes the current instruction</b> and checks that interrupts are enabled. | 2. Процессор <b>завершает текущую команду</b> и проверяет, что прерывания разрешены. | 2. CPU <b>dokončí aktuálnu inštrukciu</b> a overí, že prerušenia sú povolené.
l 3. The PC and flags are saved on the stack; further interrupts are masked. | 3. PC и флаги сохраняются в стеке, новые прерывания маскируются. | 3. PC a príznaky sa uložia do zásobníka, ďalšie prerušenia sa zamaskujú.
l 4. The vector number selects the ISR address in the <b>vector table</b>. | 4. По номеру вектора берётся адрес обработчика из <b>таблицы векторов</b>. | 4. Podľa čísla vektora sa z <b>tabuľky vektorov</b> zoberie adresa obsluhy (ISR).
l 5. The ISR saves the registers it uses, serves the device, clears the request, restores the registers. | 5. Обработчик сохраняет нужные регистры, обслуживает устройство, сбрасывает запрос, восстанавливает регистры. | 5. ISR uloží použité registre, obslúži zariadenie, zruší žiadosť a obnoví registre.
l 6. The return instruction (IRET) restores the flags and PC. | 6. Команда возврата (IRET) восстанавливает флаги и PC. | 6. Návratová inštrukcia (IRET) obnoví príznaky a PC.
h Priorities and masking | Приоритеты и маскирование | Priority a maskovanie
p With <b>nested interrupts</b> a more important request can interrupt a running ISR. A <b>maskable</b> interrupt can be disabled by software; a <b>non-maskable</b> one (NMI) cannot and is used for serious failures. The ISR should be short, longer work is postponed. | При <b>вложенных прерываниях</b> более важный запрос может прервать работающий обработчик. <b>Маскируемое</b> прерывание можно запретить программно, <b>немаскируемое</b> (NMI) нельзя, оно для серьёзных сбоев. Обработчик должен быть коротким, долгую работу откладывают. | Pri <b>vnorených prerušeniach</b> môže dôležitejšia žiadosť prerušiť bežiacu obsluhu. <b>Maskovateľné</b> prerušenie možno softvérovo zakázať, <b>nemaskovateľné</b> (NMI) nie, slúži pre vážne poruchy. ISR má byť krátka, dlhšia práca sa odloží.
c Address of table entry = table base + vector number × entry size
T Interrupt service routine (ISR) | Обработчик прерывания (ISR) | Obsluha prerušenia (ISR) | Code that runs in response to an interrupt | Код, который выполняется в ответ на прерывание | Kód, ktorý sa vykoná ako reakcia na prerušenie
T Interrupt vector table | Таблица векторов прерываний | Tabuľka vektorov prerušení | Contains the addresses of service routines | Содержит адреса обработчиков | Obsahuje adresy obslužných rutín
T IRQ | = | = | Request signal from a device for the processor's attention | Сигнал запроса от устройства к процессору | Signál, ktorým zariadenie žiada o obsluhu procesorom
T Maskable interrupt | Маскируемое прерывание | Maskovateľné prerušenie | Can be temporarily disabled by software | Можно временно запретить программно | Dá sa dočasne softvérovo zakázať
T NMI | = | = | Interrupt that cannot be disabled, used for serious hardware faults | Прерывание, которое нельзя запретить, для серьёзных аппаратных сбоев | Prerušenie, ktoré sa nedá zakázať, určené pre vážne hardvérové poruchy
T Exception | Исключение | Výnimka | Synchronous event caused by an error in the running instruction | Синхронное событие из-за ошибки в выполняемой команде | Synchrónna udalosť spôsobená chybou vo vykonávanej inštrukcii
T System call (trap) | Системный вызов (trap) | Systémové volanie (trap) | Deliberate software interrupt that asks the OS for a service | Намеренное программное прерывание для запроса услуги ОС | Zámerné softvérové prerušenie so žiadosťou o službu OS
T Interrupt controller | Контроллер прерываний | Radič prerušení | Collects requests and passes on the one with the highest priority | Собирает запросы и передаёт самый приоритетный | Zbiera žiadosti a odovzdá tú s najvyššou prioritou
T Interrupt latency | Задержка прерывания | Latencia prerušenia | Time from the request to the first instruction of the ISR | Время от запроса до первой команды обработчика | Čas od žiadosti po prvú inštrukciu ISR
T Context saving | Сохранение контекста | Uloženie kontextu | Storing the PC, flags and registers so the program can continue later | Запись PC, флагов и регистров, чтобы программа могла продолжиться | Uloženie PC, príznakov a registrov, aby program mohol pokračovať
+ The processor normally accepts an external interrupt after finishing the current instruction. | Обычно процессор принимает внешнее прерывание после завершения текущей команды. | Procesor bežne prijme vonkajšie prerušenie po dokončení aktuálnej inštrukcie.
+ The return address is saved before the ISR starts. | Адрес возврата сохраняется до запуска обработчика. | Návratová adresa sa uloží pred spustením ISR.
+ Division by zero is a synchronous exception. | Деление на ноль — синхронное исключение. | Delenie nulou je synchrónna výnimka.
+ With nested interrupts, a higher-priority request can interrupt a running ISR. | При вложенных прерываниях более приоритетный запрос может прервать обработчик. | Pri vnorených prerušeniach môže žiadosť s vyššou prioritou prerušiť bežiacu ISR.
+ The ISR must restore the registers it has changed. | Обработчик должен восстановить изменённые регистры. | ISR musí obnoviť registre, ktoré zmenila.
+ A timer interrupt lets the OS switch between processes. | Прерывание таймера позволяет ОС переключать процессы. | Prerušenie od časovača umožňuje OS prepínať procesy.
- After an interrupt the program starts again from the beginning. | После прерывания программа запускается с начала. | Po prerušení sa program spustí od začiatku.
> It continues from the saved PC. | Она продолжается с сохранённого PC. | Pokračuje od uloženého PC.
- A non-maskable interrupt can be disabled by clearing the interrupt flag. | Немаскируемое прерывание можно запретить сбросом флага прерываний. | Nemaskovateľné prerušenie možno zakázať vynulovaním príznaku prerušení.
> The flag affects only maskable interrupts. | Флаг действует только на маскируемые прерывания. | Príznak ovplyvňuje iba maskovateľné prerušenia.
- The vector table stores the data read from devices. | Таблица векторов хранит данные, прочитанные с устройств. | Tabuľka vektorov ukladá údaje prečítané zo zariadení.
> It stores the addresses of ISRs. | Она хранит адреса обработчиков. | Ukladá adresy obslužných rutín.
- A keyboard interrupt is synchronous with the running program. | Прерывание от клавиатуры синхронно с выполняемой программой. | Prerušenie od klávesnice je synchrónne s bežiacim programom.
> External interrupts are asynchronous. | Внешние прерывания асинхронны. | Vonkajšie prerušenia sú asynchrónne.
- An ISR should do as much work as possible. | Обработчик должен делать как можно больше работы. | ISR má vykonať čo najviac práce.
> It should be short so that it does not delay other interrupts. | Он должен быть коротким, чтобы не задерживать другие прерывания. | Má byť krátka, aby nezdržiavala ostatné prerušenia.
- A system call is caused by an external device. | Системный вызов порождается внешним устройством. | Systémové volanie spôsobuje vonkajšie zariadenie.
> The program itself causes it with a special instruction. | Его вызывает сама программа специальной командой. | Vyvolá ho sám program špeciálnou inštrukciou.
?2 What is the correct order of steps? | Какой порядок шагов правильный? | Aké je správne poradie krokov?
* Finish instruction, save PC and flags, find the vector, run ISR, IRET | Завершить команду, сохранить PC и флаги, найти вектор, выполнить ISR, IRET | Dokončiť inštrukciu, uložiť PC a príznaky, nájsť vektor, vykonať ISR, IRET
x Run ISR, save PC and flags, finish instruction, IRET | Выполнить ISR, сохранить PC и флаги, завершить команду, IRET | Vykonať ISR, uložiť PC a príznaky, dokončiť inštrukciu, IRET
x Find the vector, IRET, save PC and flags, run ISR | Найти вектор, IRET, сохранить PC и флаги, выполнить ISR | Nájsť vektor, IRET, uložiť PC a príznaky, vykonať ISR
x Save PC and flags, run ISR, find the vector, IRET | Сохранить PC и флаги, выполнить ISR, найти вектор, IRET | Uložiť PC a príznaky, vykonať ISR, nájsť vektor, IRET
% Type of event: | Тип события: | Typ udalosti:
= h | External hardware interrupt | Внешнее аппаратное прерывание | Vonkajšie hardvérové prerušenie
= s | Software interrupt | Программное прерывание | Softvérové prerušenie
= e | Exception | Исключение | Výnimka
@ h | The network card received a packet | Сетевая карта получила пакет | Sieťová karta prijala paket
@ h | The timer has expired | Сработал таймер | Uplynul čas časovača
@ h | The disk has finished a transfer | Диск завершил передачу | Disk dokončil prenos
@ s | The program asks the OS to open a file | Программа просит ОС открыть файл | Program žiada OS o otvorenie súboru
@ s | A program executes the SYSCALL instruction | Программа выполняет команду SYSCALL | Program vykoná inštrukciu SYSCALL
@ e | Division by zero | Деление на ноль | Delenie nulou
@ e | Access to a page that is not in memory | Обращение к странице, которой нет в памяти | Prístup na stránku, ktorá nie je v pamäti
@ e | Unknown instruction code | Неизвестный код команды | Neznámy kód inštrukcie
`);

topic('a7', 'Multiprocessor and distributed systems | Мультипроцессорные и распределённые системы | Multiprocesorové a distribuované systémy', String.raw`
h Shared or distributed memory | Общая или распределённая память | Spoločná alebo distribuovaná pamäť
d memories
l <b>UMA (SMP)</b>: all processors reach memory equally fast; the bus is the limit. | <b>UMA (SMP)</b>: все процессоры обращаются к памяти одинаково быстро; ограничение — шина. | <b>UMA (SMP)</b>: všetky procesory pristupujú k pamäti rovnako rýchlo; obmedzením je zbernica.
l <b>NUMA</b>: memory is shared, but local memory is faster than remote. | <b>NUMA</b>: память общая, но своя быстрее чужой. | <b>NUMA</b>: pamäť je spoločná, ale lokálna je rýchlejšia než vzdialená.
l <b>Cluster</b>: each node has its own memory and OS; nodes exchange messages (MPI). | <b>Кластер</b>: у каждого узла своя память и ОС; узлы обмениваются сообщениями (MPI). | <b>Klaster</b>: každý uzol má vlastnú pamäť a OS; uzly si posielajú správy (MPI).
h Cache coherence | Когерентность кэшей | Koherencia cache
p If two cores keep a copy of the same address, a write by one makes the other copy old. A coherence protocol such as <b>MESI</b> (Modified, Exclusive, Shared, Invalid) solves this: before writing, other copies are invalidated. Snooping watches a shared bus; a directory suits large systems. | Если два ядра держат копию одного адреса, запись одним делает копию другого устаревшей. Это решает протокол когерентности, например <b>MESI</b> (Modified, Exclusive, Shared, Invalid): перед записью чужие копии объявляются недействительными. Snooping следит за общей шиной, каталог подходит большим системам. | Ak dve jadrá držia kópiu tej istej adresy, zápis jedného spôsobí, že druhá kópia je neaktuálna. Rieši to koherenčný protokol, napríklad <b>MESI</b> (Modified, Exclusive, Shared, Invalid): pred zápisom sa ostatné kópie zneplatnia. Snooping sleduje spoločnú zbernicu, adresár sa hodí pre veľké systémy.
h Amdahl's law | Закон Амдала | Amdahlov zákon
c S(N) = 1 / ((1 − p) + p / N)        p = parallel part, N = processors
c p = 0.9, N = 8:   1 / (0.1 + 0.1125) = 4.71
c N → ∞:            1 / 0.1 = 10
p The sequential part sets the limit: with 10% sequential code the speedup never exceeds 10. <b>Gustafson's law</b> says that with more processors we usually solve bigger problems: S = N − (1 − p)(N − 1). | Предел задаёт последовательная часть: при 10% последовательного кода ускорение не превысит 10. <b>Закон Густафсона</b>: с ростом числа процессоров обычно растёт и задача: S = N − (1 − p)(N − 1). | Hranicu určuje sekvenčná časť: pri 10 % sekvenčného kódu zrýchlenie neprekročí 10. <b>Gustafsonov zákon</b>: s viac procesormi zvyčajne riešime väčšie úlohy: S = N − (1 − p)(N − 1).
h Distributed systems | Распределённые системы | Distribuované systémy
p Independent computers connected by a network that look like one system. Benefits: scaling, fault tolerance, sharing. Difficulties: partial failures, no common clock, delays, consistency. | Независимые компьютеры, соединённые сетью, выглядят как одна система. Плюсы: масштабирование, отказоустойчивость, общие ресурсы. Сложности: частичные отказы, нет общих часов, задержки, согласованность. | Nezávislé počítače spojené sieťou, ktoré sa javia ako jeden systém. Výhody: škálovanie, odolnosť proti poruchám, zdieľanie. Ťažkosti: čiastočné poruchy, žiadne spoločné hodiny, oneskorenia, konzistencia.
T UMA | = | = | Every processor reaches the shared memory in the same time | Все процессоры обращаются к общей памяти за одинаковое время | Každý procesor pristupuje k spoločnej pamäti za rovnaký čas
T NUMA | = | = | Shared memory where access time depends on which node holds the data | Общая память, где время доступа зависит от узла с данными | Spoločná pamäť, kde čas prístupu závisí od uzla s údajmi
T Cluster | Кластер | Klaster | Independent computers with their own memory connected by a network | Независимые компьютеры со своей памятью, соединённые сетью | Samostatné počítače s vlastnou pamäťou prepojené sieťou
T Cache coherence | Когерентность кэшей | Koherencia cache | All processors see the same current value of one address | Все процессоры видят одно актуальное значение адреса | Všetky procesory vidia tú istú aktuálnu hodnotu adresy
T MESI | = | = | Coherence protocol with four states of a cache line | Протокол когерентности с четырьмя состояниями строки кэша | Koherenčný protokol so štyrmi stavmi riadka cache
T Amdahl's law | Закон Амдала | Amdahlov zákon | Speedup of a fixed-size problem is limited by its sequential part | Ускорение задачи фиксированного размера ограничено последовательной частью | Zrýchlenie úlohy pevnej veľkosti je obmedzené sekvenčnou časťou
T Gustafson's law | Закон Густафсона | Gustafsonov zákon | Speedup when the problem grows with the number of processors | Ускорение, когда задача растёт вместе с числом процессоров | Zrýchlenie, keď úloha rastie s počtom procesorov
T Message passing | Передача сообщений | Odovzdávanie správ | Communication between nodes without shared memory | Обмен между узлами без общей памяти | Komunikácia uzlov bez spoločnej pamäte
T Race condition | Состояние гонки | Súbeh (race condition) | The result depends on the timing of parallel threads | Результат зависит от порядка выполнения параллельных потоков | Výsledok závisí od časovania paralelných vlákien
T False sharing | Ложное разделение | Falošné zdieľanie | Cores change different variables that lie in one cache line | Ядра меняют разные переменные, лежащие в одной строке кэша | Jadrá menia rôzne premenné, ktoré ležia v jednom riadku cache
T Horizontal scaling | Горизонтальное масштабирование | Horizontálne škálovanie | Increasing performance by adding more machines | Рост производительности за счёт добавления машин | Zvyšovanie výkonu pridávaním ďalších strojov
+ In a cluster the nodes communicate by sending messages. | В кластере узлы общаются, посылая сообщения. | V klastri uzly komunikujú posielaním správ.
+ According to Amdahl's law, the sequential part limits the maximum speedup. | По закону Амдала максимум ускорения ограничен последовательной частью. | Podľa Amdahlovho zákona sekvenčná časť obmedzuje maximálne zrýchlenie.
+ In MESI, a line in the Modified state is present in only one cache. | В MESI строка в состоянии Modified есть только в одном кэше. | V MESI je riadok v stave Modified iba v jednej cache.
+ In a NUMA system local memory is faster than remote memory. | В системе NUMA локальная память быстрее удалённой. | V systéme NUMA je lokálna pamäť rýchlejšia než vzdialená.
+ One node of a distributed system can fail while the others keep working. | В распределённой системе один узел может отказать, а остальные работают. | V distribuovanom systéme môže jeden uzol zlyhať a ostatné pracujú ďalej.
+ Shared memory requires synchronisation of threads that write to the same data. | При общей памяти нужна синхронизация потоков, пишущих в одни данные. | Spoločná pamäť vyžaduje synchronizáciu vlákien, ktoré zapisujú do rovnakých údajov.
- Doubling the number of cores always doubles the speed. | Удвоение числа ядер всегда удваивает скорость. | Zdvojnásobenie počtu jadier vždy zdvojnásobí rýchlosť.
> The sequential part and communication limit the gain. | Выигрыш ограничен последовательной частью и обменом. | Zisk obmedzuje sekvenčná časť a komunikácia.
- Cluster nodes share one physical memory. | Узлы кластера используют одну физическую память. | Uzly klastra zdieľajú jednu fyzickú pamäť.
> Each node has its own memory. | У каждого узла своя память. | Každý uzol má vlastnú pamäť.
- Cache coherence matters only in single-processor systems. | Когерентность кэшей важна только в однопроцессорных системах. | Koherencia cache je dôležitá iba v jednoprocesorových systémoch.
> The problem appears when several caches hold copies. | Проблема возникает, когда копии есть в нескольких кэшах. | Problém vzniká, keď kópie držia viaceré cache.
- All nodes of a distributed system have exactly synchronised clocks. | У всех узлов распределённой системы точно синхронные часы. | Všetky uzly distribuovaného systému majú presne synchronizované hodiny.
> There is no common clock; logical clocks or NTP are used. | Общих часов нет, используют логические часы или NTP. | Spoločné hodiny neexistujú, používajú sa logické hodiny alebo NTP.
- With 5% sequential code the speedup can be unlimited. | При 5% последовательного кода ускорение может быть неограниченным. | Pri 5 % sekvenčného kódu môže byť zrýchlenie neobmedzené.
> The limit is 1 / 0.05 = 20. | Предел 1 / 0.05 = 20. | Hranica je 1 / 0.05 = 20.
- In UMA the access time depends on the processor's position. | В UMA время доступа зависит от расположения процессора. | V UMA závisí čas prístupu od polohy procesora.
> That is NUMA; in UMA it is uniform. | Это NUMA, а в UMA время одинаковое. | To je NUMA; v UMA je rovnaký.
?3 Core A has a line in state S (Shared) and wants to write to it. What must happen under MESI? | У ядра A строка в состоянии S (Shared), и оно хочет в неё писать. Что требует MESI? | Jadro A má riadok v stave S (Shared) a chce doň zapísať. Čo vyžaduje MESI?
* The other copies are invalidated and A moves to state M | Остальные копии становятся недействительными, A переходит в M | Ostatné kópie sa zneplatnia a A prejde do stavu M
x A writes at once and stays in S | A сразу пишет и остаётся в S | A hneď zapíše a zostane v S
x All cores move to state E | Все ядра переходят в E | Všetky jadrá prejdú do stavu E
x The line is deleted from main memory | Строка удаляется из основной памяти | Riadok sa vymaže z hlavnej pamäte
`);

topic('a8', 'Computer networks | Основы сетей | Základy počítačových sietí', String.raw`
h Layered models | Уровневые модели | Vrstvové modely
d osi
p Each layer uses the services of the layer below and adds its own header (<b>encapsulation</b>). Data unit names: segment (transport), packet (network), frame (data link), bit (physical). | Каждый уровень пользуется услугами нижнего и добавляет свой заголовок (<b>инкапсуляция</b>). Единицы данных: сегмент (транспортный), пакет (сетевой), кадр (канальный), бит (физический). | Každá vrstva využíva služby nižšej a pridáva vlastnú hlavičku (<b>zapuzdrenie</b>). Jednotky: segment (transportná), paket (sieťová), rámec (linková), bit (fyzická).
h IP addresses and subnets | IP-адреса и подсети | IP adresy a podsiete
p An IPv4 address has 32 bits. The prefix /n says that the first n bits are the network. Usable hosts = 2<sup>32−n</sup> − 2, because the first address is the network and the last one is broadcast. | Адрес IPv4 — 32 бита. Префикс /n означает, что первые n битов — сеть. Хостов 2<sup>32−n</sup> − 2: первый адрес занимает сеть, последний — широковещательный. | IPv4 adresa má 32 bitov. Prefix /n znamená, že prvých n bitov je sieť. Použiteľných hostov je 2<sup>32−n</sup> − 2, lebo prvá adresa je sieť a posledná broadcast.
c 192.168.1.77/26   mask 255.255.255.192, block 256 − 192 = 64
c network    192.168.1.64
c hosts      192.168.1.65 … 192.168.1.126   (62)
c broadcast  192.168.1.127
l Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. NAT translates them to public addresses. IPv6 has 128 bits. | Частные диапазоны: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. NAT переводит их в публичные адреса. IPv6 — 128 битов. | Súkromné rozsahy: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. NAT ich prekladá na verejné adresy. IPv6 má 128 bitov.
h TCP and UDP | TCP и UDP | TCP a UDP
th Property ; TCP ; UDP | Свойство ; TCP ; UDP | Vlastnosť ; TCP ; UDP
tr Connection ; yes, 3-way handshake ; no | Соединение ; да, трёхстороннее рукопожатие ; нет | Spojenie ; áno, trojcestný handshake ; nie
tr Reliable, in order ; yes ; no | Надёжно и по порядку ; да ; нет | Spoľahlivo a v poradí ; áno ; nie
tr Use ; web, e-mail, files ; DNS, calls, games | Применение ; веб, почта, файлы ; DNS, звонки, игры | Použitie ; web, e-mail, súbory ; DNS, hovory, hry
c SYN →   ← SYN+ACK   ACK →
h What happens when you open a web page | Что происходит при открытии сайта | Čo sa stane pri otvorení webu
l DNS turns the name into an IP address. | DNS превращает имя в IP-адрес. | DNS preloží meno na IP adresu.
l ARP finds the MAC address of the default gateway. | ARP находит MAC-адрес шлюза. | ARP zistí MAC adresu brány.
l TCP connection, then TLS, then the HTTP request. | Соединение TCP, затем TLS, затем запрос HTTP. | TCP spojenie, potom TLS, potom požiadavka HTTP.
T Router | Маршрутизатор | Smerovač (router) | Connects networks and forwards packets by IP address | Соединяет сети и пересылает пакеты по IP-адресу | Spája siete a posiela pakety podľa IP adresy
T Switch | Коммутатор | Prepínač (switch) | Forwards frames inside a local network by MAC address | Пересылает кадры в локальной сети по MAC-адресу | Posiela rámce v lokálnej sieti podľa MAC adresy
T DNS | = | = | Translates domain names to IP addresses | Переводит доменные имена в IP-адреса | Prekladá doménové mená na IP adresy
T DHCP | = | = | Automatically assigns IP settings to devices | Автоматически выдаёт устройствам настройки IP | Automaticky prideľuje zariadeniam IP nastavenia
T ARP | = | = | Finds the MAC address for a known IP address | Находит MAC-адрес по известному IP-адресу | Zistí MAC adresu k známej IP adrese
T NAT | = | = | Translates private addresses to a public one | Переводит частные адреса в публичный | Prekladá súkromné adresy na verejnú
T TCP | = | = | Reliable transport with a connection and ordered delivery | Надёжный транспорт с соединением и доставкой по порядку | Spoľahlivý transport so spojením a doručením v poradí
T UDP | = | = | Fast transport without a connection or delivery guarantee | Быстрый транспорт без соединения и гарантии доставки | Rýchly transport bez spojenia a záruky doručenia
T Port | Порт | Port | Number that identifies an application on a host | Номер, определяющий приложение на хосте | Číslo, ktoré určuje aplikáciu na hostiteľovi
T Subnet mask | Маска подсети | Maska podsiete | Tells which bits of an IP address belong to the network | Показывает, какие биты IP-адреса относятся к сети | Určuje, ktoré bity IP adresy patria sieti
T Encapsulation | Инкапсуляция | Zapuzdrenie | Each layer adds its header to the data from the layer above | Каждый уровень добавляет свой заголовок к данным верхнего | Každá vrstva pridá hlavičku k údajom z vyššej vrstvy
+ TCP opens a connection with a three-way handshake. | TCP устанавливает соединение трёхсторонним рукопожатием. | TCP nadväzuje spojenie trojcestným handshakom.
+ A router works at the network layer. | Маршрутизатор работает на сетевом уровне. | Smerovač pracuje na sieťovej vrstve.
+ An IPv6 address has 128 bits. | Адрес IPv6 содержит 128 битов. | IPv6 adresa má 128 bitov.
+ The first address of a subnet identifies the network itself. | Первый адрес подсети обозначает саму сеть. | Prvá adresa podsiete označuje samotnú sieť.
+ HTTPS uses TCP port 443 by default. | HTTPS по умолчанию использует порт TCP 443. | HTTPS štandardne používa TCP port 443.
+ UDP is suitable for real-time calls because a late packet is useless. | UDP подходит для звонков: опоздавший пакет уже бесполезен. | UDP je vhodné pre hovory v reálnom čase, lebo oneskorený paket je zbytočný.
- UDP guarantees that packets arrive in order. | UDP гарантирует порядок доставки пакетов. | UDP zaručuje poradie doručených paketov.
> UDP guarantees neither order nor delivery. | UDP не гарантирует ни порядок, ни доставку. | UDP nezaručuje poradie ani doručenie.
- A switch forwards frames by IP address. | Коммутатор пересылает кадры по IP-адресу. | Prepínač posiela rámce podľa IP adresy.
> An ordinary (L2) switch uses MAC addresses. | Обычный коммутатор (L2) использует MAC-адреса. | Bežný (L2) prepínač používa MAC adresy.
- The address 192.168.1.1 is routed on the public Internet. | Адрес 192.168.1.1 маршрутизируется в публичном интернете. | Adresa 192.168.1.1 sa smeruje vo verejnom internete.
> It is private and needs NAT. | Это частный адрес, нужен NAT. | Je súkromná a potrebuje NAT.
- DNS assigns IP addresses to computers in a network. | DNS выдаёт компьютерам IP-адреса. | DNS prideľuje počítačom IP adresy.
> That is DHCP; DNS translates names. | Это делает DHCP, а DNS переводит имена. | To robí DHCP; DNS prekladá mená.
- The OSI model has five layers. | Модель OSI состоит из пяти уровней. | Model OSI má päť vrstiev.
> OSI has seven layers, TCP/IP has four. | В OSI семь уровней, в TCP/IP четыре. | OSI má sedem vrstiev, TCP/IP štyri.
- A longer prefix means more hosts in the subnet. | Чем длиннее префикс, тем больше хостов в подсети. | Dlhší prefix znamená viac hostov v podsieti.
> A longer prefix leaves fewer bits for hosts. | Длинный префикс оставляет меньше битов для хостов. | Dlhší prefix necháva menej bitov pre hostov.
% OSI layer: | Уровень OSI: | Vrstva OSI:
= 7 | Application (7) | Прикладной (7) | Aplikačná (7)
= 4 | Transport (4) | Транспортный (4) | Transportná (4)
= 3 | Network (3) | Сетевой (3) | Sieťová (3)
= 2 | Data link (2) | Канальный (2) | Linková (2)
= 1 | Physical (1) | Физический (1) | Fyzická (1)
@ 7 | HTTP
@ 7 | DNS
@ 7 | SMTP
@ 4 | TCP
@ 4 | UDP
@ 4 | Port numbers | Номера портов | Čísla portov
@ 3 | IP
@ 3 | Router | Маршрутизатор | Smerovač
@ 3 | ICMP
@ 2 | Ethernet frame | Кадр Ethernet | Ethernetový rámec
@ 2 | MAC address | MAC-адрес | MAC adresa
@ 2 | Switch | Коммутатор | Prepínač
@ 1 | Optical cable | Оптический кабель | Optický kábel
@ 1 | Hub | Концентратор (hub) | Rozbočovač (hub)
@ 1 | Voltage levels on a wire | Уровни напряжения в проводе | Úrovne napätia vo vodiči
% Default port: | Порт по умолчанию: | Predvolený port:
= a | 22
= b | 25
= c | 53
= d | 80
= e | 443
@ a | SSH
@ b | SMTP
@ c | DNS
@ d | HTTP
@ e | HTTPS
`);
