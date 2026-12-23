// Deeper theory, runnable examples (r) and widgets (w) on top of the basic content. Grammar: see lib.js.
more('a1', String.raw`
^ Von Neumann model
d harvard
r machine
^ Clock and performance
p <b>CPI</b> of a real program is a weighted average: each instruction type has its share and its number of cycles. | <b>CPI</b> реальной программы — это взвешенное среднее: у каждого типа команд своя доля и своё число тактов. | <b>CPI</b> skutočného programu je vážený priemer: každý typ inštrukcií má svoj podiel a svoj počet taktov.
c 50% ALU · 1  +  30% load · 3  +  20% branch · 2  =  1.8 CPI
c MIPS = frequency / (CPI · 10⁶) = 3·10⁹ / (1.5 · 10⁶) = 2000
c speedup = old time / new time
h Levels of a computer system | Уровни компьютерной системы | Úrovne počítačového systému
p Each level hides the one below. <b>Architecture (ISA)</b> is what the programmer sees: instructions, registers, addressing. <b>Organisation (microarchitecture)</b> is how it is built: pipeline, caches. Two processors can share one ISA and be organised differently, so the same program runs on both. | Каждый уровень скрывает нижний. <b>Архитектура (ISA)</b> — то, что видит программист: команды, регистры, адресация. <b>Организация (микроархитектура)</b> — как это устроено: конвейер, кэши. У двух процессоров может быть одна ISA и разная организация, поэтому одна программа работает на обоих. | Každá úroveň skrýva nižšiu. <b>Architektúra (ISA)</b> je to, čo vidí programátor: inštrukcie, registre, adresovanie. <b>Organizácia (mikroarchitektúra)</b> je spôsob realizácie: zreťazenie, cache. Dva procesory môžu mať rovnakú ISA a odlišnú organizáciu, takže ten istý program beží na oboch.
c application → high-level language → assembly → ISA → microarchitecture → logic gates → transistors
h Other ways to classify computers | Другие классификации компьютеров | Iné klasifikácie počítačov
th Criterion ; Classes | Критерий ; Классы | Kritérium ; Triedy
tr Use ; embedded, personal, server, supercomputer | Назначение ; встроенные, персональные, серверы, суперкомпьютеры | Použitie ; vstavané, osobné, servery, superpočítače
tr Generation ; vacuum tubes, transistors, integrated circuits, microprocessors | Поколение ; лампы, транзисторы, интегральные схемы, микропроцессоры | Generácia ; elektrónky, tranzistory, integrované obvody, mikroprocesory
tr Signal ; digital, analogue, hybrid | Сигнал ; цифровые, аналоговые, гибридные | Signál ; číslicové, analógové, hybridné
+ Two processors with the same ISA can have different microarchitectures. | Процессоры с одной ISA могут иметь разную микроархитектуру. | Procesory s rovnakou ISA môžu mať rôznu mikroarchitektúru.
- The size of the L1 cache is part of the instruction set architecture. | Размер кэша L1 входит в архитектуру набора команд. | Veľkosť L1 cache je súčasťou architektúry inštrukčného súboru.
> It belongs to the microarchitecture; the program works with any cache size. | Он относится к микроархитектуре: программа работает при любом размере кэша. | Patrí k mikroarchitektúre; program funguje s cache ľubovoľnej veľkosti.
`);

more('a2', String.raw`
^ Number systems
p <b>To binary, whole part</b>: divide by 2 and read the remainders from the last to the first. <b>Fraction</b>: multiply by 2 and read the whole parts from the first to the last. | <b>В двоичную, целая часть</b>: делите на 2 и читайте остатки от последнего к первому. <b>Дробная часть</b>: умножайте на 2 и читайте целые части от первой к последней. | <b>Do dvojkovej, celá časť</b>: deľte 2 a zvyšky čítajte od posledného po prvý. <b>Zlomková časť</b>: násobte 2 a celé časti čítajte od prvej po poslednú.
c 13:     13 = 6·2 + 1,  6 = 3·2 + 0,  3 = 1·2 + 1,  1 = 0·2 + 1   →  1101
c 0.375:  0.375·2 = 0.75 → 0,  0.75·2 = 1.5 → 1,  0.5·2 = 1 → 1    →  0.011
^ Two's complement
p <b>Sign extension</b>: to widen a number, copy the sign bit to the left. −5 is 1011 in 4 bits and 1111 1011 in 8 bits. Other signed codes are sign-magnitude and one's complement; both have two zeros. | <b>Расширение знака</b>: чтобы увеличить разрядность, скопируйте знаковый бит влево. −5 — это 1011 в 4 битах и 1111 1011 в 8 битах. Другие знаковые коды — прямой и обратный, в обоих два нуля. | <b>Rozšírenie znamienka</b>: pri zväčšení počtu bitov skopírujte znamienkový bit doľava. −5 je 1011 v 4 bitoch a 1111 1011 v 8 bitoch. Ďalšie kódy sú priamy a inverzný (jednotkový doplnok); oba majú dve nuly.
^ Carry and overflow
w adder
^ IEEE 754 floating point
w float
r numbers
h Bitwise operations | Побитовые операции | Bitové operácie
th Operation ; Typical use ; Example | Операция ; Зачем ; Пример | Operácia ; Použitie ; Príklad
tr AND ; clear or test bits (mask) ; 1101 & 0110 = 0100 | AND ; обнулить или проверить биты (маска) ; 1101 & 0110 = 0100 | AND ; vynulovať alebo otestovať bity (maska) ; 1101 & 0110 = 0100
tr OR ; set bits ; 1101 OR 0110 = 1111 | OR ; установить биты ; 1101 OR 0110 = 1111 | OR ; nastaviť bity ; 1101 OR 0110 = 1111
tr XOR ; flip bits ; 1101 ^ 0110 = 1011 | XOR ; инвертировать биты ; 1101 ^ 0110 = 1011 | XOR ; preklopiť bity ; 1101 ^ 0110 = 1011
tr Shift left by k ; multiply by 2ᵏ ; 5 << 2 = 20 | Сдвиг влево на k ; умножить на 2ᵏ ; 5 << 2 = 20 | Posun doľava o k ; násobenie 2ᵏ ; 5 << 2 = 20
+ Sign extension copies the sign bit into the new upper bits. | Расширение знака копирует знаковый бит в новые старшие биты. | Rozšírenie znamienka kopíruje znamienkový bit do nových vyšších bitov.
- XOR of a value with itself gives the same value. | XOR числа с самим собой даёт то же число. | XOR čísla so sebou samým dá to isté číslo.
> Equal bits give 0, so the result is always 0. | Одинаковые биты дают 0, поэтому результат всегда 0. | Rovnaké bity dávajú 0, preto je výsledok vždy 0.
`);

more('a3', String.raw`
^ Parts of the processor
d datapath
^ Pipeline
w pipe
p <b>Forwarding</b> sends a result from the end of EX straight to the next instruction. It does not fully help after a load: the value is known only after MEM, so one cycle is lost (<b>load-use hazard</b>). | <b>Пересылка (forwarding)</b> передаёт результат из конца EX сразу следующей команде. После загрузки из памяти она помогает не до конца: значение известно только после MEM, поэтому один такт теряется (<b>load-use hazard</b>). | <b>Forwarding</b> pošle výsledok z konca EX priamo ďalšej inštrukcii. Po načítaní z pamäte nepomôže úplne: hodnota je známa až po MEM, preto sa stratí jeden takt (<b>load-use hazard</b>).
d loaduse
p <b>Branch prediction</b>: the processor guesses the direction of a jump and continues. If the guess is wrong, the instructions already in the pipeline are thrown away. | <b>Предсказание переходов</b>: процессор угадывает направление перехода и продолжает работу. Если ошибся, уже начатые команды выбрасываются. | <b>Predikcia skokov</b>: procesor odhadne smer skoku a pokračuje. Pri chybe sa rozpracované inštrukcie zahodia.
r predictor
c CPI = 1 + branch share × misprediction rate × penalty = 1 + 0.2 × 0.1 × 15 = 1.3
h Addressing modes | Способы адресации | Spôsoby adresovania
th Mode ; Where the operand is ; Example | Способ ; Где операнд ; Пример | Spôsob ; Kde je operand ; Príklad
tr Immediate ; in the instruction ; ADD R1, #5 | Непосредственная ; в самой команде ; ADD R1, #5 | Bezprostredné ; priamo v inštrukcii ; ADD R1, #5
tr Register ; in a register ; ADD R1, R2 | Регистровая ; в регистре ; ADD R1, R2 | Registrové ; v registri ; ADD R1, R2
tr Direct ; memory, address in the instruction ; LOAD R1, 1000 | Прямая ; память, адрес в команде ; LOAD R1, 1000 | Priame ; pamäť, adresa v inštrukcii ; LOAD R1, 1000
tr Register indirect ; memory, address in a register ; LOAD R1, (R2) | Косвенная регистровая ; память, адрес в регистре ; LOAD R1, (R2) | Nepriame registrové ; pamäť, adresa v registri ; LOAD R1, (R2)
tr Base + offset ; memory, register + constant ; LOAD R1, 8(R2) | Базовая со смещением ; память, регистр + константа ; LOAD R1, 8(R2) | Báza + posun ; pamäť, register + konštanta ; LOAD R1, 8(R2)
h Beyond a simple pipeline | Дальше простого конвейера | Za hranicou jednoduchého zreťazenia
l <b>Superscalar</b>: starts several instructions per cycle, so CPI can be below 1. | <b>Суперскалярный</b>: запускает несколько команд за такт, поэтому CPI может быть меньше 1. | <b>Superskalárny</b>: spúšťa viac inštrukcií za takt, takže CPI môže byť pod 1.
l <b>Out-of-order execution</b>: an instruction starts when its operands are ready; results are still committed in program order. | <b>Внеочередное выполнение</b>: команда стартует, когда готовы операнды, но результаты фиксируются в порядке программы. | <b>Vykonávanie mimo poradia</b>: inštrukcia začne, keď sú operandy pripravené; výsledky sa potvrdzujú v poradí programu.
+ Forwarding cannot remove the lost cycle when an instruction uses a value loaded by the previous one. | Пересылка не убирает потерянный такт, если команда использует значение, загруженное предыдущей. | Forwarding neodstráni stratený takt, keď inštrukcia používa hodnotu načítanú predchádzajúcou.
- In immediate addressing the instruction contains the address of the operand. | При непосредственной адресации в команде лежит адрес операнда. | Pri bezprostrednom adresovaní inštrukcia obsahuje adresu operandu.
> It contains the operand itself; an address is stored in direct addressing. | В ней лежит сам операнд; адрес хранится при прямой адресации. | Obsahuje samotný operand; adresu má pri priamom adresovaní.
`);

more('a4', String.raw`
^ Cache
d cacheaddr
w addr
p Misses have three causes, the <b>3 C</b>: <b>compulsory</b> (first access), <b>capacity</b> (the cache is too small), <b>conflict</b> (too many blocks want the same set). | У промахов три причины, <b>3 C</b>: <b>compulsory</b> (первое обращение), <b>capacity</b> (кэш мал), <b>conflict</b> (слишком много блоков претендуют на один набор). | Výpadky majú tri príčiny, <b>3 C</b>: <b>compulsory</b> (prvý prístup), <b>capacity</b> (cache je malá), <b>conflict</b> (priveľa blokov chce tú istú sadu).
^ Virtual memory
w pages
c Address with 4 KB pages: offset = 12 bits.  0x3A7F4  →  page 0x3A, offset 0x7F4
c One-level table, 32-bit address: 2²⁰ entries × 4 B = 4 MB for every process
p That is why page tables have <b>several levels</b>: parts that are not used do not exist. The price is more memory accesses, and the TLB hides them. | Поэтому таблицы страниц делают <b>многоуровневыми</b>: неиспользуемых частей просто нет. Цена — больше обращений к памяти, их скрывает TLB. | Preto majú tabuľky stránok <b>viac úrovní</b>: nepoužité časti neexistujú. Cenou je viac prístupov do pamäte, ktoré skrýva TLB.
c EAT = hit × (TLB + memory) + miss × (TLB + 2 × memory)
c 0.98 × (1 + 100) + 0.02 × (1 + 200) = 103 ns
p <b>Thrashing</b>: processes have too few frames, so the system spends its time moving pages instead of working. Solution: fewer processes or more memory. The <b>working set</b> is the set of pages a process has used recently. | <b>Пробуксовка (thrashing)</b>: у процессов слишком мало кадров, и система занята перемещением страниц, а не работой. Решение: меньше процессов или больше памяти. <b>Рабочее множество</b> — страницы, которые процесс использовал недавно. | <b>Thrashing</b>: procesy majú málo rámcov a systém namiesto práce presúva stránky. Riešenie: menej procesov alebo viac pamäte. <b>Pracovná množina</b> sú stránky, ktoré proces nedávno použil.
h Memory technology | Технологии памяти | Technológie pamätí
th Type ; Cell ; Used for | Тип ; Ячейка ; Где используется | Typ ; Bunka ; Použitie
tr SRAM ; flip-flop, 6 transistors, no refresh ; cache | SRAM ; триггер, 6 транзисторов, без регенерации ; кэш | SRAM ; preklápací obvod, 6 tranzistorov, bez obnovovania ; cache
tr DRAM ; capacitor + transistor, needs refresh ; main memory | DRAM ; конденсатор + транзистор, нужна регенерация ; основная память | DRAM ; kondenzátor + tranzistor, treba obnovovať ; hlavná pamäť
tr Flash ; keeps data without power, limited writes ; SSD | Flash ; хранит данные без питания, число записей ограничено ; SSD | Flash ; drží údaje bez napájania, obmedzený počet zápisov ; SSD
+ A conflict miss cannot happen in a fully associative cache. | В полностью ассоциативном кэше не бывает конфликтных промахов. | V plne asociatívnej cache nemôže nastať konfliktný výpadok.
`);

more('a5', String.raw`
^ Three ways to transfer data
r ioload
h Inside a transfer | Как проходит обмен | Ako prebieha prenos
p <b>Handshake</b>: with asynchronous transfer there is no common clock, so the two sides confirm each step with signals. | <b>Рукопожатие (handshake)</b>: при асинхронном обмене нет общего такта, поэтому стороны подтверждают каждый шаг сигналами. | <b>Handshake</b>: pri asynchrónnom prenose nie je spoločný takt, preto si strany každý krok potvrdzujú signálmi.
d handshake
p <b>Buffering</b> evens out different speeds of the producer and the consumer. <b>Arbitration</b> decides who gets the bus when several devices ask: daisy chain (priority by position), central arbiter, or a fair rotating order. | <b>Буферизация</b> сглаживает разную скорость источника и приёмника. <b>Арбитраж</b> решает, кому достанется шина, если её просят несколько устройств: цепочка (приоритет по месту), центральный арбитр или справедливая очередь по кругу. | <b>Vyrovnávacia pamäť</b> vyrovnáva rozdielnu rýchlosť zdroja a príjemcu. <b>Arbitráž</b> rozhoduje, kto dostane zbernicu, keď o ňu žiada viac zariadení: reťaz (priorita podľa miesta), centrálny arbiter alebo spravodlivé striedanie.
h Disk access time | Время доступа к диску | Čas prístupu na disk
c access = seek + rotational delay + transfer
c 7200 rpm, seek 9 ms, 4 KB at 100 MB/s:  9 + 4.17 + 0.04 = 13.2 ms
p Almost all the time goes to moving the head, so sequential reading is far faster than random. An SSD has no moving parts, so the difference is much smaller. | Почти всё время уходит на движение головки, поэтому последовательное чтение гораздо быстрее случайного. У SSD нет подвижных частей, и разница намного меньше. | Takmer všetok čas zaberie pohyb hlavy, preto je sekvenčné čítanie oveľa rýchlejšie než náhodné. SSD nemá pohyblivé časti, rozdiel je oveľa menší.
h RAID | = | =
th Level ; Principle ; Survives ; Usable capacity | Уровень ; Принцип ; Переживёт ; Полезный объём | Úroveň ; Princíp ; Prežije ; Využiteľná kapacita
tr 0 ; striping ; nothing ; n disks | 0 ; чередование ; ничего ; n дисков | 0 ; prekladanie ; nič ; n diskov
tr 1 ; mirroring ; 1 of 2 disks ; half | 1 ; зеркало ; 1 диск из 2 ; половина | 1 ; zrkadlenie ; 1 z 2 diskov ; polovica
tr 5 ; striping + parity ; 1 disk ; n − 1 disks | 5 ; чередование + чётность ; 1 диск ; n − 1 дисков | 5 ; prekladanie + parita ; 1 disk ; n − 1 diskov
tr 6 ; two parities ; 2 disks ; n − 2 disks | 6 ; две чётности ; 2 диска ; n − 2 дисков | 6 ; dve parity ; 2 disky ; n − 2 diskov
+ RAID 5 survives the failure of any one disk. | RAID 5 переживает отказ любого одного диска. | RAID 5 prežije výpadok ľubovoľného jedného disku.
- RAID 0 increases reliability. | RAID 0 повышает надёжность. | RAID 0 zvyšuje spoľahlivosť.
> It only increases speed; the failure of one disk destroys the whole array. | Он повышает только скорость; отказ одного диска губит весь массив. | Zvyšuje iba rýchlosť; výpadok jedného disku zničí celé pole.
`);

more('a6', String.raw`
^ Priorities and masking
d nestedirq
r nested
c Load = interrupts per second × cycles per interrupt / frequency
c 10 000 × 2000 / 2·10⁹ = 1 % of processor time
h Latency | Задержка | Oneskorenie
p <b>Interrupt latency</b> is the time from the request to the first instruction of the ISR. It grows with the length of the current instruction, with saving the context and above all with the time when interrupts are disabled. | <b>Задержка прерывания</b> — время от запроса до первой команды обработчика. Она растёт из-за длинной текущей команды, сохранения контекста и прежде всего из-за времени, когда прерывания запрещены. | <b>Oneskorenie prerušenia</b> je čas od žiadosti po prvú inštrukciu ISR. Rastie s dĺžkou aktuálnej inštrukcie, s ukladaním kontextu a najmä s časom, keď sú prerušenia zakázané.
h Exceptions in detail | Подробнее об исключениях | Výnimky podrobnejšie
th Kind ; After handling ; Example | Вид ; После обработки ; Пример | Druh ; Po obsluhe ; Príklad
tr Fault ; the same instruction runs again ; page fault | Fault ; та же команда выполняется снова ; отказ страницы | Fault ; tá istá inštrukcia sa zopakuje ; výpadok stránky
tr Trap ; continues with the next instruction ; system call, breakpoint | Trap ; продолжение со следующей команды ; системный вызов, точка останова | Trap ; pokračuje sa ďalšou inštrukciou ; systémové volanie, breakpoint
tr Abort ; the program cannot continue ; hardware failure | Abort ; программу продолжить нельзя ; сбой оборудования | Abort ; program nemôže pokračovať ; porucha hardvéru
p Interrupts also make <b>multitasking</b> possible: the timer regularly interrupts the program and gives the operating system a chance to switch processes. | Прерывания делают возможной и <b>многозадачность</b>: таймер регулярно прерывает программу, и операционная система может переключить процесс. | Prerušenia umožňujú aj <b>multitasking</b>: časovač pravidelne preruší program a operačný systém môže prepnúť proces.
+ After a page fault is handled, the instruction that caused it is executed again. | После обработки отказа страницы команда, которая его вызвала, выполняется заново. | Po obsluhe výpadku stránky sa inštrukcia, ktorá ho spôsobila, vykoná znova.
- After a system call, the same instruction is executed again. | После системного вызова та же команда выполняется ещё раз. | Po systémovom volaní sa tá istá inštrukcia vykoná znova.
> A system call is a trap: the program continues with the next instruction. | Системный вызов — это trap: программа продолжается со следующей команды. | Systémové volanie je trap: program pokračuje ďalšou inštrukciou.
`);

more('a7', String.raw`
^ Shared or distributed memory
r race
p This is a <b>race condition</b>: the result depends on who is faster. The part that must not be interrupted is the <b>critical section</b>; it is protected by a lock (mutex), a semaphore or an atomic instruction such as compare-and-swap. | Это <b>состояние гонки</b>: результат зависит от того, кто быстрее. Участок, который нельзя прерывать, — <b>критическая секция</b>; её защищают блокировкой (мьютексом), семафором или атомарной командой, например compare-and-swap. | Toto je <b>súbeh (race condition)</b>: výsledok závisí od toho, kto je rýchlejší. Časť, ktorú nemožno prerušiť, je <b>kritická sekcia</b>; chráni sa zámkom (mutex), semaforom alebo atomickou inštrukciou, napríklad compare-and-swap.
^ Cache coherence
d mesi
th State ; Other copies ; Memory is current | Состояние ; Другие копии ; Память актуальна | Stav ; Iné kópie ; Pamäť je aktuálna
tr Modified ; none ; no | Modified ; нет ; нет | Modified ; žiadne ; nie
tr Exclusive ; none ; yes | Exclusive ; нет ; да | Exclusive ; žiadne ; áno
tr Shared ; possible ; yes | Shared ; возможны ; да | Shared ; možné ; áno
tr Invalid ; the line is not valid ; — | Invalid ; строка недействительна ; — | Invalid ; riadok je neplatný ; —
p <b>False sharing</b>: two cores write different variables that lie in one cache line. The line jumps between the caches and the program slows down although no data is shared. | <b>Ложное разделение</b>: два ядра пишут разные переменные, лежащие в одной строке кэша. Строка прыгает между кэшами, и программа тормозит, хотя общих данных нет. | <b>Falošné zdieľanie</b>: dve jadrá zapisujú rôzne premenné v jednom riadku cache. Riadok preskakuje medzi cache a program sa spomalí, hoci sa údaje nezdieľajú.
^ Amdahl's law
w amdahl
c efficiency = speedup / number of processors = 4.71 / 8 = 59 %
^ Distributed systems
l <b>Client–server</b>: a central service, simple control, one weak point. <b>Peer-to-peer</b>: equal nodes, no centre, harder to manage. | <b>Клиент–сервер</b>: центральная служба, простое управление, одно слабое место. <b>Peer-to-peer</b>: равноправные узлы без центра, управлять сложнее. | <b>Klient–server</b>: centrálna služba, jednoduché riadenie, jedno slabé miesto. <b>Peer-to-peer</b>: rovnocenné uzly bez centra, ťažšie riadenie.
l <b>Logical clocks</b> (Lamport) order events without a common time: before sending add 1, on receipt take max(own, received) + 1. | <b>Логические часы</b> (Лэмпорт) упорядочивают события без общего времени: перед отправкой +1, при получении max(своё, полученное) + 1. | <b>Logické hodiny</b> (Lamport) usporiadajú udalosti bez spoločného času: pred odoslaním +1, pri prijatí max(vlastný, prijatý) + 1.
l <b>Consensus</b> (Raft, Paxos): nodes agree on one value. To survive f crashed nodes they need 2f + 1 nodes. | <b>Консенсус</b> (Raft, Paxos): узлы договариваются об одном значении. Чтобы пережить f отказавших узлов, нужно 2f + 1 узлов. | <b>Konsenzus</b> (Raft, Paxos): uzly sa dohodnú na jednej hodnote. Na prežitie f výpadkov treba 2f + 1 uzlov.
- Doubling the number of processors always halves the run time. | Удвоение числа процессоров всегда вдвое сокращает время. | Zdvojnásobenie počtu procesorov vždy skráti čas na polovicu.
> The sequential part and communication do not get faster (Amdahl). | Последовательная часть и обмен данными не ускоряются (Амдал). | Sekvenčná časť a komunikácia sa nezrýchlia (Amdahl).
`);

more('a8', String.raw`
^ Layered models
d encaps
p <b>CRC</b> at the end of a frame is a checksum: a damaged frame is recognised and thrown away. | <b>CRC</b> в конце кадра — контрольная сумма: повреждённый кадр распознают и отбрасывают. | <b>CRC</b> na konci rámca je kontrolný súčet: poškodený rámec sa rozpozná a zahodí.
th Device ; Layer ; Decides by | Устройство ; Уровень ; По чему решает | Zariadenie ; Vrstva ; Rozhoduje podľa
tr Hub ; 1 ; nothing, copies to all outputs | Концентратор ; 1 ; ни по чему, копирует на все выходы | Hub ; 1 ; ničoho, kopíruje na všetky výstupy
tr Switch ; 2 ; MAC address | Коммутатор ; 2 ; MAC-адрес | Prepínač ; 2 ; MAC adresa
tr Router ; 3 ; IP address and routing table | Маршрутизатор ; 3 ; IP-адрес и таблица маршрутов | Smerovač ; 3 ; IP adresa a smerovacia tabuľka
^ IP addresses and subnets
w subnet
p A router compares the address with its table and uses the <b>longest matching prefix</b>. For 10.1.2.3 the route 10.1.0.0/16 wins over 10.0.0.0/8. The default route 0.0.0.0/0 is used when nothing else matches. | Маршрутизатор сравнивает адрес со своей таблицей и берёт <b>самый длинный совпавший префикс</b>. Для 10.1.2.3 маршрут 10.1.0.0/16 побеждает 10.0.0.0/8. Маршрут по умолчанию 0.0.0.0/0 — если больше ничего не подошло. | Smerovač porovná adresu s tabuľkou a použije <b>najdlhší zhodný prefix</b>. Pre 10.1.2.3 vyhrá cesta 10.1.0.0/16 nad 10.0.0.0/8. Predvolená cesta 0.0.0.0/0 sa použije, keď nič iné nesedí.
^ TCP and UDP
d tcp
l <b>Flow control</b> protects the receiver: it announces how much it can accept (window). <b>Congestion control</b> protects the network: the sender slows down after losses. | <b>Управление потоком</b> защищает получателя: он сообщает, сколько готов принять (окно). <b>Управление перегрузкой</b> защищает сеть: отправитель замедляется при потерях. | <b>Riadenie toku</b> chráni príjemcu: oznamuje, koľko dokáže prijať (okno). <b>Riadenie zahltenia</b> chráni sieť: odosielateľ po stratách spomalí.
l A <b>port</b> identifies the application, an IP address the computer. A connection is given by both addresses, both ports and the protocol. | <b>Порт</b> указывает на приложение, IP-адрес — на компьютер. Соединение задают оба адреса, оба порта и протокол. | <b>Port</b> určuje aplikáciu, IP adresa počítač. Spojenie určujú obe adresy, oba porty a protokol.
th Protocol ; Port ; Transport | Протокол ; Порт ; Транспорт | Protokol ; Port ; Transport
tr HTTP / HTTPS ; 80 / 443 ; TCP
tr DNS ; 53 ; UDP, TCP
tr SSH ; 22 ; TCP
tr SMTP ; 25 ; TCP
tr DHCP ; 67, 68 ; UDP
h How long a transfer takes | Сколько длится передача | Ako dlho trvá prenos
c transmission = size / bandwidth        propagation = distance / signal speed
c 1500 B at 10 Mb/s = 1.2 ms             1000 km in fibre at 2·10⁸ m/s = 5 ms
p Watch the units: bandwidth is given in <b>bits</b> per second, file size in <b>bytes</b>. | Следите за единицами: скорость сети дают в <b>битах</b> в секунду, размер файла — в <b>байтах</b>. | Pozor na jednotky: rýchlosť siete sa udáva v <b>bitoch</b> za sekundu, veľkosť súboru v <b>bajtoch</b>.
+ A router chooses the route with the longest matching prefix. | Маршрутизатор выбирает маршрут с самым длинным совпавшим префиксом. | Smerovač vyberá cestu s najdlhším zhodným prefixom.
- Flow control in TCP protects the network from congestion. | Управление потоком в TCP защищает сеть от перегрузки. | Riadenie toku v TCP chráni sieť pred zahltením.
> Flow control protects the receiver; the network is protected by congestion control. | Управление потоком защищает получателя, а сеть — управление перегрузкой. | Riadenie toku chráni príjemcu; sieť chráni riadenie zahltenia.
`);

more('d1', String.raw`
^ Asymptotic notation
w growth
^ How to count
c for i in range(n):                 n times
c     for j in range(i, n):          n, n−1, … 1 times   →  n(n+1)/2  →  Θ(n²)
c while n > 1: n = n // 2            Θ(log n)
c T(n) = 2T(n/2) + n    a = 2, b = 2, k = 1 = log₂2   →  Θ(n log n)   merge sort
c T(n) = T(n/2) + 1     a = 1, b = 2, k = 0 = log₂1   →  Θ(log n)     binary search
c T(n) = 7T(n/2) + n²   k = 2 < log₂7 ≈ 2.81          →  Θ(n^2.81)    Strassen
d mergetree
p <b>Amortised complexity</b> is the average cost per operation in a long series. Appending to a dynamic array is sometimes O(n), when it has to grow, but O(1) amortised, because doubling is rare. | <b>Амортизированная сложность</b> — средняя цена операции в длинной серии. Добавление в динамический массив иногда стоит O(n), когда он растёт, но амортизированно O(1), потому что удвоение бывает редко. | <b>Amortizovaná zložitosť</b> je priemerná cena operácie v dlhej sérii. Pridanie do dynamického poľa niekedy stojí O(n), keď sa pole zväčšuje, ale amortizovane O(1), lebo zdvojnásobenie je zriedkavé.
^ Sorting and searching
w sort
r search
p No sort based on <b>comparisons</b> can beat Ω(n log n) in the worst case. Counting sort and radix sort avoid comparisons and take O(n + k), but only for suitable keys. | Ни одна сортировка на <b>сравнениях</b> не может быть быстрее Ω(n log n) в худшем случае. Сортировка подсчётом и поразрядная обходятся без сравнений за O(n + k), но только для подходящих ключей. | Žiadne triedenie založené na <b>porovnávaní</b> nemôže byť v najhoršom prípade lepšie než Ω(n log n). Counting sort a radix sort neporovnávajú a trvajú O(n + k), ale iba pre vhodné kľúče.
h Ways to design an algorithm | Способы построения алгоритмов | Metódy návrhu algoritmov
th Method ; Idea ; Example | Метод ; Идея ; Пример | Metóda ; Myšlienka ; Príklad
tr Divide and conquer ; split, solve parts, combine ; merge sort | Разделяй и властвуй ; разбить, решить части, собрать ; merge sort | Rozdeľ a panuj ; rozdeliť, vyriešiť časti, spojiť ; merge sort
tr Greedy ; take the best step now ; Dijkstra, Kruskal | Жадный ; лучший шаг прямо сейчас ; Дейкстра, Краскал | Pažravá ; teraz najlepší krok ; Dijkstra, Kruskal
tr Dynamic programming ; store results of repeated subproblems ; knapsack | Динамическое программирование ; хранить ответы повторяющихся подзадач ; рюкзак | Dynamické programovanie ; ukladať výsledky opakovaných podproblémov ; batoh
tr Backtracking ; try, and return from a dead end ; sudoku, 8 queens | Перебор с возвратом ; пробовать и возвращаться из тупика ; судоку, 8 ферзей | Backtracking ; skúšať a vracať sa zo slepej uličky ; sudoku, 8 dám
h P and NP | P и NP | P a NP
p <b>P</b>: problems solvable in polynomial time. <b>NP</b>: problems whose proposed solution can be <i>checked</i> in polynomial time. Every P problem is in NP; whether P = NP is not known. <b>NP-complete</b> problems (SAT, travelling salesman as a yes/no question) are the hardest in NP. | <b>P</b>: задачи, решаемые за полиномиальное время. <b>NP</b>: задачи, предложенное решение которых можно <i>проверить</i> за полиномиальное время. Каждая задача из P лежит в NP; равны ли P и NP, неизвестно. <b>NP-полные</b> (SAT, коммивояжёр в виде вопроса да/нет) — самые трудные в NP. | <b>P</b>: problémy riešiteľné v polynomiálnom čase. <b>NP</b>: problémy, ktorých navrhnuté riešenie sa dá v polynomiálnom čase <i>overiť</i>. Každý problém z P je v NP; či P = NP, sa nevie. <b>NP-úplné</b> (SAT, obchodný cestujúci ako otázka áno/nie) sú najťažšie v NP.
+ Every problem in P is also in NP. | Каждая задача из P принадлежит и NP. | Každý problém z P patrí aj do NP.
- NP means that the problem cannot be solved in polynomial time. | NP означает, что задачу нельзя решить за полиномиальное время. | NP znamená, že problém sa nedá vyriešiť v polynomiálnom čase.
> NP means that a solution can be checked in polynomial time; it includes all of P. | NP означает, что решение можно проверить за полиномиальное время; туда входит и весь P. | NP znamená, že riešenie sa dá v polynomiálnom čase overiť; obsahuje aj celé P.
`);

more('d2', String.raw`
^ Idea
r twostacks
^ Algebraic specification
p <b>How to evaluate a term</b>: replace step by step using the axioms, from the inside out. | <b>Как вычислить терм</b>: заменяйте по аксиомам шаг за шагом, изнутри наружу. | <b>Ako vyhodnotiť term</b>: nahrádzajte krok za krokom podľa axióm, zvnútra von.
c top(pop(push(push(new, 3), 7)))
c   = top(push(new, 3))          pop(push(s, x)) = s
c   = 3                          top(push(s, x)) = x
p <b>How to write axioms</b>: take every observer and modifier and say what it does to every constructor. With 2 constructors and 3 other operations that is 6 equations. | <b>Как писать аксиомы</b>: возьмите каждый селектор и модификатор и опишите, что он даёт на каждом конструкторе. При 2 конструкторах и 3 остальных операциях это 6 равенств. | <b>Ako písať axiómy</b>: vezmite každý selektor a modifikátor a určte, čo spraví s každým konštruktorom. Pri 2 konštruktoroch a 3 ďalších operáciách je to 6 rovníc.
c sorts: Set, Elem, Bool
c in(empty, x)     = false
c in(add(s, y), x) = if x = y then true else in(s, x)
^ Typical ADTs
r brackets
h ADT and its implementations | АТД и его реализации | ADT a jeho implementácie
th ADT ; Implementation ; Insert ; Take out or find | АТД ; Реализация ; Вставка ; Извлечение или поиск | ADT ; Implementácia ; Vloženie ; Výber alebo hľadanie
tr Stack ; array or list ; O(1) ; O(1) | Стек ; массив или список ; O(1) ; O(1) | Zásobník ; pole alebo zoznam ; O(1) ; O(1)
tr Queue ; circular array ; O(1) ; O(1) | Очередь ; кольцевой массив ; O(1) ; O(1) | Front ; kruhové pole ; O(1) ; O(1)
tr Priority queue ; heap ; O(log n) ; O(log n) | Очередь с приоритетом ; куча ; O(log n) ; O(log n) | Prioritný front ; halda ; O(log n) ; O(log n)
tr Map ; hash table ; O(1) average ; O(1) average | Словарь ; хеш-таблица ; O(1) в среднем ; O(1) в среднем | Mapa ; hašovacia tabuľka ; O(1) priemerne ; O(1) priemerne
tr Map, ordered ; balanced tree ; O(log n) ; O(log n) | Упорядоченный словарь ; сбалансированное дерево ; O(log n) ; O(log n) | Usporiadaná mapa ; vyvážený strom ; O(log n) ; O(log n)
c Circular queue in an array of size m:  next = (index + 1) mod m
d ringqueue
+ In a circular array, the index after the last cell is 0. | В кольцевом массиве за последней ячейкой следует индекс 0. | V kruhovom poli nasleduje za poslednou bunkou index 0.
- Changing the implementation of an ADT changes its axioms. | Смена реализации АТД меняет его аксиомы. | Zmena implementácie ADT zmení jeho axiómy.
> Axioms describe the behaviour, which stays the same for every implementation. | Аксиомы описывают поведение, оно одинаково для любой реализации. | Axiómy opisujú správanie, ktoré je pri každej implementácii rovnaké.
`);

more('d3', String.raw`
^ Binary search tree and heap
w tree
p <b>Deleting from a BST</b>: a leaf is simply removed; a node with one child is replaced by the child; a node with two children takes the value of its inorder successor (the smallest in the right subtree), and that one is deleted. | <b>Удаление из BST</b>: лист просто убирают; узел с одним потомком заменяют потомком; узел с двумя берёт значение следующего по порядку (наименьшего справа), а тот удаляют. | <b>Mazanie z BST</b>: list sa jednoducho odstráni; uzol s jedným potomkom sa nahradí potomkom; uzol s dvoma prevezme hodnotu inorder nasledovníka (najmenší v pravom podstrome) a ten sa zmaže.
d rotation
p A rotation keeps the order A &lt; x &lt; B &lt; y &lt; C and lowers the tree. An AVL tree rotates when the heights of the two subtrees differ by 2. | Поворот сохраняет порядок A &lt; x &lt; B &lt; y &lt; C и понижает дерево. AVL-дерево поворачивают, когда высоты поддеревьев отличаются на 2. | Rotácia zachová poradie A &lt; x &lt; B &lt; y &lt; C a zníži strom. AVL strom rotuje, keď sa výšky podstromov líšia o 2.
c Heap in an array:   [2, 5, 3, 9, 6, 8]
c index i:  parent (i − 1) div 2,   children 2i + 1 and 2i + 2
c insert 1: put it at the end, swap with the parent while it is smaller   →  [1, 5, 2, 9, 6, 8, 3]
p <b>B-tree</b>: many keys in one node, so the tree is very low. It suits disks, because one node is one block; databases use its variant, the B+ tree, for indexes. | <b>B-дерево</b>: много ключей в узле, поэтому дерево очень низкое. Удобно для дисков, ведь узел — это один блок; в базах данных для индексов используют его вариант, B+ дерево. | <b>B-strom</b>: veľa kľúčov v jednom uzle, preto je strom veľmi nízky. Hodí sa na disky, lebo uzol je jeden blok; databázy používajú na indexy jeho variant, B+ strom.
^ Hash table
d hashing
r hash
l <b>Linear probing</b>: try the next cell, h, h+1, h+2 … Simple, but clusters appear. A deleted cell must be marked, not emptied, otherwise the search would stop too early. | <b>Линейное пробирование</b>: пробуем следующую ячейку, h, h+1, h+2 … Просто, но появляются скопления. Удалённую ячейку помечают, а не очищают, иначе поиск остановится раньше времени. | <b>Lineárne skúšanie</b>: skúša sa ďalšia bunka h, h+1, h+2 … Jednoduché, ale vznikajú zhluky. Zmazaná bunka sa označí, nevyprázdni, inak by hľadanie skončilo predčasne.
^ Graphs
r graph
c Dijkstra from A:  A–B 4, A–C 1, C–B 2, B–D 5
c take A (0):  B = 4, C = 1
c take C (1):  B = min(4, 1 + 2) = 3
c take B (3):  D = 3 + 5 = 8
`);

more('d4', String.raw`
^ From model to tables
d mntables
p <b>PK</b> marks the primary key, <b>FK</b> a foreign key. In the middle table the two foreign keys together form the primary key. | <b>PK</b> — первичный ключ, <b>FK</b> — внешний. В средней таблице два внешних ключа вместе образуют первичный. | <b>PK</b> je primárny kľúč, <b>FK</b> cudzí kľúč. V strednej tabuľke dva cudzie kľúče spolu tvoria primárny.
^ Functional dependency and keys
w fd
p <b>Armstrong's axioms</b> give all other dependencies: <b>reflexivity</b> (Y ⊆ X ⇒ X → Y), <b>augmentation</b> (X → Y ⇒ XZ → YZ), <b>transitivity</b> (X → Y and Y → Z ⇒ X → Z). | <b>Аксиомы Армстронга</b> дают все остальные зависимости: <b>рефлексивность</b> (Y ⊆ X ⇒ X → Y), <b>пополнение</b> (X → Y ⇒ XZ → YZ), <b>транзитивность</b> (X → Y и Y → Z ⇒ X → Z). | <b>Armstrongove axiómy</b> dávajú všetky ostatné závislosti: <b>reflexívnosť</b> (Y ⊆ X ⇒ X → Y), <b>rozšírenie</b> (X → Y ⇒ XZ → YZ), <b>tranzitívnosť</b> (X → Y a Y → Z ⇒ X → Z).
p <b>Finding a key by hand</b>: attributes that are never on a right side must be in every key. Compute their closure; if it is not everything, add further attributes one at a time. | <b>Как найти ключ вручную</b>: атрибуты, которых нет ни в одной правой части, входят в каждый ключ. Найдите их замыкание; если это не всё, добавляйте атрибуты по одному. | <b>Ako nájsť kľúč ručne</b>: atribúty, ktoré nie sú na žiadnej pravej strane, musia byť v každom kľúči. Vypočítajte ich uzáver; ak to nie je všetko, pridávajte ďalšie po jednom.
^ Example: orders to 3NF
h 3NF or BCNF? | 3NF или BCNF? | 3NF alebo BCNF?
p In <b>BCNF</b> every determinant is a superkey. 3NF allows one exception: the right side is part of some candidate key. | В <b>BCNF</b> каждый детерминант — суперключ. 3NF допускает исключение: правая часть входит в какой-то потенциальный ключ. | V <b>BCNF</b> je každý determinant superkľúčom. 3NF dovoľuje výnimku: pravá strana je súčasťou niektorého kandidátskeho kľúča.
c Lessons(student, course, teacher)
c student, course → teacher       teacher → course
c keys: {student, course}, {student, teacher}   →  3NF yes, BCNF no (teacher is not a superkey)
p A good decomposition is <b>lossless</b>: joining the parts gives exactly the original rows. For two parts it holds if their common attributes determine all of one part. It should also <b>preserve dependencies</b>; 3NF can always do both, BCNF not always. | Хорошая декомпозиция — <b>без потерь</b>: соединение частей даёт ровно исходные строки. Для двух частей это так, если общие атрибуты определяют всю одну из частей. Ещё она должна <b>сохранять зависимости</b>; 3NF всегда может и то и другое, BCNF — не всегда. | Dobrá dekompozícia je <b>bezstratová</b>: spojením častí dostaneme presne pôvodné riadky. Pre dve časti to platí, ak spoločné atribúty určujú celú jednu časť. Mala by aj <b>zachovať závislosti</b>; 3NF vie vždy oboje, BCNF nie vždy.
p <b>Denormalisation</b> deliberately stores something twice to make reading faster. The price is the duty to keep the copies consistent. | <b>Денормализация</b> намеренно хранит данные дважды, чтобы быстрее читать. Цена — следить, чтобы копии совпадали. | <b>Denormalizácia</b> zámerne ukladá niečo dvakrát, aby bolo čítanie rýchlejšie. Cenou je povinnosť udržiavať kópie zhodné.
- Every relation can be decomposed into BCNF without losing any dependency. | Любое отношение можно привести к BCNF без потери зависимостей. | Každú reláciu možno rozložiť do BCNF bez straty závislostí.
> The decomposition can always be lossless, but some dependencies may be lost. | Декомпозиция всегда может быть без потерь данных, но часть зависимостей может пропасть. | Dekompozícia môže byť vždy bezstratová, ale niektoré závislosti sa môžu stratiť.
`);

more('d5', String.raw`
^ JOIN
r sqljoin
^ Order of evaluation
r sqlgroup
^ Example: students above their group's average
r sqlabove
^ NULL
th a ; b ; a AND b ; a OR b
tr true ; NULL ; NULL ; true
tr false ; NULL ; false ; NULL
tr NULL ; NULL ; NULL ; NULL
r sqlnull
h Constraints and foreign keys | Ограничения и внешние ключи | Obmedzenia a cudzie kľúče
c CREATE TABLE orders (
c   id      INTEGER PRIMARY KEY,
c   total   DECIMAL(10,2) NOT NULL CHECK (total >= 0),
c   client  INTEGER REFERENCES clients(id) ON DELETE CASCADE
c );
l <b>ON DELETE</b>: CASCADE deletes the dependent rows as well, SET NULL clears the reference, RESTRICT refuses to delete. | <b>ON DELETE</b>: CASCADE удаляет и зависимые строки, SET NULL обнуляет ссылку, RESTRICT запрещает удаление. | <b>ON DELETE</b>: CASCADE zmaže aj závislé riadky, SET NULL vynuluje odkaz, RESTRICT mazanie odmietne.
l <b>DELETE</b> removes chosen rows, <b>TRUNCATE</b> all rows, <b>DROP</b> the table itself. | <b>DELETE</b> удаляет выбранные строки, <b>TRUNCATE</b> все строки, <b>DROP</b> саму таблицу. | <b>DELETE</b> odstráni vybrané riadky, <b>TRUNCATE</b> všetky riadky, <b>DROP</b> samotnú tabuľku.
h Sets, views, indexes | Множества, представления, индексы | Množiny, pohľady, indexy
l <b>UNION</b> removes duplicates, <b>UNION ALL</b> keeps them. <b>INTERSECT</b>: rows in both, <b>EXCEPT</b>: rows only in the first. | <b>UNION</b> убирает повторы, <b>UNION ALL</b> оставляет. <b>INTERSECT</b> — строки из обоих, <b>EXCEPT</b> — только из первого. | <b>UNION</b> odstráni duplicity, <b>UNION ALL</b> ich ponechá. <b>INTERSECT</b>: riadky v oboch, <b>EXCEPT</b>: iba v prvom.
l A <b>view</b> is a stored query: it simplifies work and restricts access, but it holds no data of its own. | <b>Представление (view)</b> — сохранённый запрос: упрощает работу и ограничивает доступ, но своих данных не хранит. | <b>Pohľad (view)</b> je uložený dopyt: zjednoduší prácu a obmedzí prístup, ale nemá vlastné údaje.
l An <b>index</b> (usually a B+ tree) makes searching O(log n) but slows INSERT, UPDATE and DELETE and takes space. An index on (a, b) helps with conditions on a, or on a and b, not on b alone. | <b>Индекс</b> (обычно B+ дерево) ускоряет поиск до O(log n), но замедляет INSERT, UPDATE и DELETE и занимает место. Индекс по (a, b) помогает для условий по a или по a и b, но не по одному b. | <b>Index</b> (zvyčajne B+ strom) zrýchli hľadanie na O(log n), ale spomalí INSERT, UPDATE a DELETE a zaberá miesto. Index na (a, b) pomôže pri podmienkach na a, alebo na a aj b, nie iba na b.
`);

more('d6', String.raw`
^ ACID
r sqltx
^ Anomalies and isolation levels
d lostupdate
^ Locks and deadlock
w schedule
th Held \ wanted ; S ; X | Есть \ нужно ; S ; X | Držaný \ žiadaný ; S ; X
tr S ; yes ; no | S ; да ; нет | S ; áno ; nie
tr X ; no ; no | X ; нет ; нет | X ; nie ; nie
l <b>Strict 2PL</b> holds exclusive locks until COMMIT, so others never read uncommitted data and there are no cascading rollbacks. | <b>Строгий 2PL</b> держит исключительные блокировки до COMMIT, поэтому другие не читают незафиксированное и нет каскадных откатов. | <b>Striktný 2PL</b> drží exkluzívne zámky až do COMMIT, preto iní nečítajú nepotvrdené údaje a nevznikajú kaskádové návraty.
l <b>MVCC</b>: a write creates a new version of the row and readers see an older one. Readers and writers do not block each other (PostgreSQL, Oracle). | <b>MVCC</b>: запись создаёт новую версию строки, а читатели видят старую. Читатели и писатели не блокируют друг друга (PostgreSQL, Oracle). | <b>MVCC</b>: zápis vytvorí novú verziu riadka a čitatelia vidia staršiu. Čitatelia a zapisovatelia sa navzájom neblokujú (PostgreSQL, Oracle).
h Recovery after a crash | Восстановление после сбоя | Obnova po havárii
p The rule of <b>write-ahead logging</b>: the log record goes to disk before the changed data. After a restart, committed transactions are repeated (<b>redo</b>) and unfinished ones are cancelled (<b>undo</b>). A <b>checkpoint</b> shortens the part of the log that must be read. | Правило <b>write-ahead log</b>: запись в журнал попадает на диск раньше изменённых данных. После перезапуска зафиксированные транзакции повторяют (<b>redo</b>), незавершённые отменяют (<b>undo</b>). <b>Контрольная точка</b> сокращает часть журнала, которую надо прочитать. | Pravidlo <b>write-ahead log</b>: záznam v logu sa zapíše na disk pred zmenenými údajmi. Po reštarte sa potvrdené transakcie zopakujú (<b>redo</b>) a nedokončené zrušia (<b>undo</b>). <b>Kontrolný bod</b> skráti časť logu, ktorú treba prečítať.
c log:  T1 start · T1 A: 100→30 · T2 start · T1 commit · T2 B: 50→90 · CRASH
c T1 has a commit     →  redo:  A = 30
c T2 has no commit    →  undo:  B = 50
h Transactions on several servers | Транзакции на нескольких серверах | Transakcie na viacerých serveroch
p <b>Two-phase commit (2PC)</b>: the coordinator first asks everyone "can you commit?" and only when all say yes does it order COMMIT. Weakness: if the coordinator fails at the wrong moment, the others wait. Do not confuse it with 2PL, which is about locks. | <b>Двухфазная фиксация (2PC)</b>: координатор сначала спрашивает всех «можете зафиксировать?» и только при всех «да» приказывает COMMIT. Слабое место: если координатор упадёт в неудачный момент, остальные ждут. Не путайте с 2PL — он про блокировки. | <b>Dvojfázové potvrdenie (2PC)</b>: koordinátor sa najprv všetkých opýta „môžete potvrdiť?“ a až keď všetci súhlasia, prikáže COMMIT. Slabina: ak koordinátor zlyhá v nevhodnej chvíli, ostatní čakajú. Nezamieňajte s 2PL, ktorý sa týka zámkov.
+ In write-ahead logging, the log record reaches the disk before the changed data. | При write-ahead logging запись журнала попадает на диск раньше изменённых данных. | Pri write-ahead logging sa záznam logu dostane na disk pred zmenenými údajmi.
- Two-phase locking and two-phase commit are two names for the same protocol. | Двухфазная блокировка и двухфазная фиксация — два названия одного протокола. | Dvojfázové zamykanie a dvojfázové potvrdenie sú dva názvy toho istého protokolu.
> 2PL orders the locks of one database; 2PC agrees a common COMMIT among several servers. | 2PL управляет блокировками в базе; 2PC согласует общий COMMIT нескольких серверов. | 2PL riadi zámky v databáze; 2PC dohodne spoločný COMMIT viacerých serverov.
`);

more('d7', String.raw`
^ Why NoSQL
r documents
^ BASE, replication, sharding
d replshard
w quorum
p <b>Consistent hashing</b>: nodes and keys are placed on a circle and a key belongs to the next node clockwise. When a node is added, only about 1/N of the keys move; with hash mod N almost all would move. | <b>Согласованное хеширование</b>: узлы и ключи размещают на окружности, ключ принадлежит следующему узлу по часовой стрелке. При добавлении узла переезжает около 1/N ключей; при hash mod N переехали бы почти все. | <b>Konzistentné hašovanie</b>: uzly a kľúče sú na kružnici a kľúč patrí najbližšiemu uzlu v smere hodinových ručičiek. Pri pridaní uzla sa presunie asi 1/N kľúčov; pri hash mod N takmer všetky.
d ring
^ When to choose a document database
h Embed or reference | Вложить или сослаться | Vnoriť alebo odkázať
th  ; Embed ; Reference |  ; Вложить ; Ссылка |  ; Vnoriť ; Odkázať
tr Read together ; yes, one read ; more queries | Читаются вместе ; да, одно чтение ; несколько запросов | Čítajú sa spolu ; áno, jedno čítanie ; viac dopytov
tr Shared by many ; copies must be updated ; one place | Общие для многих ; надо обновлять копии ; одно место | Zdieľané viacerými ; treba meniť kópie ; jedno miesto
tr Amount ; small and limited ; may grow without limit | Количество ; небольшое, ограниченное ; может расти без предела | Množstvo ; malé, obmedzené ; môže rásť bez obmedzenia
p <b>Design rule</b>: a relational schema is designed from the data (normalisation), a document or column schema from the <b>queries</b> that the application will ask. | <b>Правило проектирования</b>: реляционную схему строят от данных (нормализация), документную или колоночную — от <b>запросов</b>, которые будет задавать приложение. | <b>Pravidlo návrhu</b>: relačná schéma sa navrhuje podľa údajov (normalizácia), dokumentová alebo stĺpcová podľa <b>dopytov</b> aplikácie.
+ With consistent hashing, adding a node moves only a small part of the keys. | При согласованном хешировании добавление узла перемещает лишь малую часть ключей. | Pri konzistentnom hašovaní pridanie uzla presunie iba malú časť kľúčov.
- Sharding protects data against the failure of a node. | Шардирование защищает данные от отказа узла. | Sharding chráni údaje pred výpadkom uzla.
> Protection comes from replication; sharding only divides the data. | Защищает репликация; шардирование только делит данные. | Chráni replikácia; sharding údaje iba rozdelí.
`);

more('s1', String.raw`
^ Four principles
r account
p Python hides an attribute only by renaming it (two underscores). In Java the keyword <b>private</b> is checked by the compiler. The idea is the same: the state changes only through methods that check the rules. | Python прячет атрибут только переименованием (два подчёркивания). В Java слово <b>private</b> проверяет компилятор. Идея одна: состояние меняется только через методы, которые проверяют правила. | Python skryje atribút iba premenovaním (dve podčiarknutia). V Jave kľúčové slovo <b>private</b> kontroluje prekladač. Myšlienka je rovnaká: stav sa mení iba cez metódy, ktoré kontrolujú pravidlá.
^ Overriding and overloading
r shapes
d vtable
p <b>How it works inside</b>: the object knows its class, and the class has a table of methods. The call looks into the table of the <b>real</b> class. | <b>Как это работает внутри</b>: объект знает свой класс, а у класса есть таблица методов. Вызов смотрит в таблицу <b>реального</b> класса. | <b>Ako to funguje vnútri</b>: objekt pozná svoju triedu a trieda má tabuľku metód. Volanie sa pozrie do tabuľky <b>skutočnej</b> triedy.
^ Interface and abstract class
h SOLID with examples | SOLID с примерами | SOLID s príkladmi
th Principle ; Broken when | Принцип ; Нарушен, когда | Princíp ; Porušený, keď
tr Single responsibility ; class Invoice computes, prints and sends e-mail | Единственная ответственность ; класс Invoice считает, печатает и шлёт письма | Jediná zodpovednosť ; trieda Invoice počíta, tlačí aj posiela e-mail
tr Open/closed ; every new shape means editing a long if–else | Открыт/закрыт ; ради каждой новой фигуры правят длинный if–else | Otvorené/zatvorené ; každý nový tvar znamená úpravu dlhého if–else
tr Liskov substitution ; Penguin extends Bird, but fly() throws an error | Подстановка Лисков ; Penguin наследует Bird, но fly() даёт ошибку | Liskovej substitúcia ; Penguin dedí od Bird, ale fly() vyhodí chybu
tr Interface segregation ; a printer must implement scan() and fax() | Разделение интерфейсов ; принтер обязан реализовать scan() и fax() | Segregácia rozhraní ; tlačiareň musí implementovať scan() a fax()
tr Dependency inversion ; business logic creates MySqlDatabase itself | Инверсия зависимостей ; бизнес-логика сама создаёт MySqlDatabase | Inverzia závislostí ; biznis logika si sama vytvára MySqlDatabase
h Composition or inheritance | Композиция или наследование | Kompozícia alebo dedičnosť
p Ask "is it a …?" A car <b>is</b> a vehicle: inheritance. A car <b>has</b> an engine: composition. Inheritance binds the subclass to the details of the parent; a composed part can be replaced even at run time. | Спросите «это является …?» Машина <b>является</b> транспортом: наследование. У машины <b>есть</b> двигатель: композиция. Наследование привязывает подкласс к деталям родителя, а составную часть можно заменить даже во время работы. | Opýtajte sa „je to …?“ Auto <b>je</b> vozidlo: dedičnosť. Auto <b>má</b> motor: kompozícia. Dedičnosť viaže podtriedu na detaily rodiča; časť v kompozícii možno vymeniť aj za behu.
+ With dynamic binding, the class of the real object decides which method runs. | При динамическом связывании метод выбирается по классу реального объекта. | Pri dynamickej väzbe rozhoduje o metóde trieda skutočného objektu.
- A subclass that throws an error in an inherited method respects the Liskov principle. | Подкласс, бросающий ошибку в унаследованном методе, соблюдает принцип Лисков. | Podtrieda, ktorá v zdedenej metóde vyhodí chybu, dodržiava Liskovej princíp.
> It cannot replace the parent, so the principle is broken. | Он не может заменить родителя, значит принцип нарушен. | Nemôže nahradiť rodiča, preto je princíp porušený.
`);

more('s2', String.raw`
^ Procedures and parameters
r params
p Python passes a <b>reference to the object by value</b>: the procedure can change a list, but assigning a new value to the parameter does not affect the caller. Java treats objects the same way. | Python передаёт <b>ссылку на объект по значению</b>: процедура может изменить список, но присваивание параметру не влияет на вызывающего. В Java с объектами так же. | Python odovzdáva <b>odkaz na objekt hodnotou</b>: procedúra môže zmeniť zoznam, ale priradenie novej hodnoty parametru volajúceho neovplyvní. Java pracuje s objektmi rovnako.
h Where variables live | Где живут переменные | Kde žijú premenné
d memorylayout
l <b>Stack</b>: local variables and return addresses, freed automatically on return. <b>Heap</b>: objects created while running, freed by the programmer (C) or the garbage collector (Java, Python). | <b>Стек</b>: локальные переменные и адреса возврата, освобождается сам при выходе. <b>Куча</b>: объекты, созданные во время работы, освобождает программист (C) или сборщик мусора (Java, Python). | <b>Zásobník</b>: lokálne premenné a návratové adresy, uvoľní sa sám pri návrate. <b>Halda</b>: objekty vytvorené za behu, uvoľňuje ich programátor (C) alebo garbage collector (Java, Python).
l <b>Scope</b> is where a name can be used, <b>lifetime</b> is how long the variable exists. A static local variable in C has a local scope but lives for the whole program. | <b>Область видимости</b> — где имя доступно, <b>время жизни</b> — сколько переменная существует. Статическая локальная переменная в C видна локально, но живёт всю программу. | <b>Rozsah platnosti</b> je miesto, kde možno meno použiť, <b>životnosť</b> je čas existencie premennej. Statická lokálna premenná v C má lokálny rozsah, ale žije počas celého programu.
^ Recursion
r fib
c Trace of fact(4)
c fact(4) = 4 · fact(3)
c               3 · fact(2)
c                   2 · fact(1)
c                       1            ← base case
c returns: 1 → 2 → 6 → 24
h From recursion to a loop with a stack | Из рекурсии в цикл со стеком | Z rekurzie na cyklus so zásobníkom
c def preorder(root):
c     stack = [root]
c     while stack:
c         node = stack.pop()
c         if node:
c             print(node.key)
c             stack.append(node.right)    # right first, so left is taken first
c             stack.append(node.left)
h Good structure | Хорошая структура | Dobrá štruktúra
p <b>Cohesion</b> says how closely the parts of one module belong together: it should be <b>high</b>. <b>Coupling</b> says how much modules depend on each other: it should be <b>low</b>. Global variables increase coupling, parameters make it visible. | <b>Связность (cohesion)</b> — насколько части одного модуля относятся к одному делу: должна быть <b>высокой</b>. <b>Зацепление (coupling)</b> — насколько модули зависят друг от друга: должно быть <b>низким</b>. Глобальные переменные увеличивают зацепление, параметры делают его видимым. | <b>Súdržnosť (cohesion)</b> hovorí, ako veľmi časti modulu patria k sebe: má byť <b>vysoká</b>. <b>Previazanosť (coupling)</b> hovorí, ako veľmi moduly od seba závisia: má byť <b>nízka</b>. Globálne premenné ju zvyšujú, parametre ju robia viditeľnou.
+ Good modules have high cohesion and low coupling. | У хороших модулей высокая связность и низкое зацепление. | Dobré moduly majú vysokú súdržnosť a nízku previazanosť.
- Local variables of a function are stored on the heap and freed by the programmer. | Локальные переменные функции лежат в куче, их освобождает программист. | Lokálne premenné funkcie sú na halde a uvoľňuje ich programátor.
> They are on the stack and disappear when the function returns. | Они лежат на стеке и исчезают при выходе из функции. | Sú na zásobníku a pri návrate z funkcie zaniknú.
`);

more('s3', String.raw`
^ Class diagram
c class Library:                          class Book:
c     def __init__(self, name):               def __init__(self, title, year):
c         self.name = name                        self.title = title
c         self._books = []                        self._year = year
c     def add(self, b):                   class EBook(Book):        # inherits
c         self._books.append(b)               def open(self): ...
l <b>Aggregation or composition?</b> Delete the whole. If the part disappears too (a room of a house), it is composition; if it goes on living (a player of a team), it is aggregation. | <b>Агрегация или композиция?</b> Удалите целое. Если часть исчезает вместе с ним (комната дома) — композиция; если живёт дальше (игрок команды) — агрегация. | <b>Agregácia alebo kompozícia?</b> Zrušte celok. Ak zanikne aj časť (izba domu), je to kompozícia; ak žije ďalej (hráč tímu), je to agregácia.
^ Activity diagram
h State machine diagram | Диаграмма состояний | Stavový diagram
d states
p It shows the life of <b>one object</b>. An arrow is labelled <code>event [condition] / action</code>. Do not confuse it with an activity diagram, which shows the steps of a process. | Она показывает жизнь <b>одного объекта</b>. Стрелку подписывают <code>событие [условие] / действие</code>. Не путайте с диаграммой деятельности: та показывает шаги процесса. | Ukazuje život <b>jedného objektu</b>. Šípka má popis <code>udalosť [podmienka] / akcia</code>. Nezamieňajte s diagramom aktivít, ktorý ukazuje kroky procesu.
r states
h Component and deployment diagram | Диаграммы компонентов и развёртывания | Diagram komponentov a nasadenia
d deployment
p A <b>component</b> diagram shows software parts and the interfaces between them. A <b>deployment</b> diagram shows on which hardware or environment (node) the parts run. | Диаграмма <b>компонентов</b> показывает части программы и интерфейсы между ними. Диаграмма <b>развёртывания</b> — на каком оборудовании или в какой среде (узле) они работают. | Diagram <b>komponentov</b> ukazuje softvérové časti a rozhrania medzi nimi. Diagram <b>nasadenia</b> ukazuje, na akom hardvéri alebo v akom prostredí (uzle) bežia.
+ A state machine diagram describes how one object reacts to events during its life. | Диаграмма состояний описывает, как один объект реагирует на события в течение жизни. | Stavový diagram opisuje, ako jeden objekt počas života reaguje na udalosti.
- A deployment diagram shows inheritance between classes. | Диаграмма развёртывания показывает наследование классов. | Diagram nasadenia ukazuje dedičnosť medzi triedami.
> It shows nodes and the software running on them; inheritance is in the class diagram. | Она показывает узлы и работающие на них программы; наследование — в диаграмме классов. | Ukazuje uzly a softvér, ktorý na nich beží; dedičnosť je v diagrame tried.
`);

more('s4', String.raw`
^ Relationships
th Question ; «include» ; «extend» | Вопрос ; «include» ; «extend» | Otázka ; «include» ; «extend»
tr Does it run every time? ; yes ; only under a condition | Выполняется всегда? ; да ; только при условии | Vykoná sa vždy? ; áno ; iba pri splnení podmienky
tr Is the base complete without it? ; no ; yes | Базовый сценарий полон без него? ; нет ; да | Je základ bez neho úplný? ; nie ; áno
tr Arrow points to ; the included use case ; the base use case | Стрелка идёт к ; включаемому ; базовому | Šípka smeruje k ; vloženému ; základnému
tr Example ; Pay → Check the card ; Print a receipt → Pay | Пример ; Оплатить → Проверить карту ; Напечатать чек → Оплатить | Príklad ; Zaplatiť → Overiť kartu ; Vytlačiť doklad → Zaplatiť
^ Example: Log in
d flows
r login
h From a use case to tests | От use case к тестам | Od use case k testom
p Every path through the scenario is at least one test: the main flow and each alternative. The precondition is the starting state of the test, the postcondition is the expected result. | Каждый путь по сценарию — минимум один тест: основной поток и каждая альтернатива. Предусловие — начальное состояние теста, постусловие — ожидаемый результат. | Každá cesta scenárom je aspoň jeden test: hlavný tok a každá alternatíva. Predpoklad je východiskový stav testu, výsledný stav je očakávaný výsledok.
th Test ; Input ; Expected | Тест ; Ввод ; Ожидается | Test ; Vstup ; Očakáva sa
tr Main flow ; correct password ; home page | Основной поток ; верный пароль ; главная страница | Hlavný tok ; správne heslo ; domovská stránka
tr 4a ; wrong, then correct ; error, then home page | 4a ; неверный, потом верный ; ошибка, потом главная | 4a ; zlé, potom správne ; chyba, potom domovská stránka
tr 4b ; wrong three times ; account locked | 4b ; три раза неверный ; аккаунт заблокирован | 4b ; trikrát zlé ; účet zablokovaný
h Finding actors and use cases | Как найти акторов и use cases | Ako nájsť aktorov a use cases
l Actors: who uses the system, who maintains it, which other systems it talks to, does something start by time? | Акторы: кто пользуется системой, кто её обслуживает, с какими системами она общается, запускается ли что-то по времени? | Aktori: kto systém používa, kto ho udržiava, s akými systémami komunikuje, spúšťa sa niečo podľa času?
l An actor is a <b>role</b>, not a person: one librarian can also be a reader. | Актор — это <b>роль</b>, а не человек: библиотекарь может быть и читателем. | Aktor je <b>rola</b>, nie osoba: knihovník môže byť aj čitateľom.
l Right size: the actor gets a result of value. "Order goods" is a use case, "Click OK" is not. | Правильный размер: актор получает ценный результат. «Заказать товар» — use case, «Нажать OK» — нет. | Správna veľkosť: aktor získa hodnotný výsledok. „Objednať tovar“ je use case, „Kliknúť na OK“ nie.
l A <b>user story</b> is shorter: "As a reader I want to reserve a book so that nobody takes it before me", with acceptance criteria. | <b>User story</b> короче: «Как читатель я хочу забронировать книгу, чтобы её не забрали раньше меня», плюс критерии приёмки. | <b>User story</b> je kratší: „Ako čitateľ chcem rezervovať knihu, aby mi ju nikto nevzal“, s akceptačnými kritériami.
- An actor is always a human. | Актор — всегда человек. | Aktor je vždy človek.
> It can also be another system, a device or time. | Это может быть и другая система, устройство или время. | Môže to byť aj iný systém, zariadenie alebo čas.
`);

more('s5', String.raw`
^ Observer
r observer
^ Strategy and Factory
d strategy
r strategy
^ MVC
d mvc
h Other patterns worth knowing | Другие полезные шаблоны | Ďalšie dôležité vzory
th Pattern ; Problem it solves ; Example | Шаблон ; Какую проблему решает ; Пример | Vzor ; Aký problém rieši ; Príklad
tr Adapter ; the interface does not fit ; old payment library | Adapter ; интерфейс не подходит ; старая платёжная библиотека | Adapter ; rozhranie nesedí ; stará platobná knižnica
tr Decorator ; add behaviour without changing the class ; compressed stream | Decorator ; добавить поведение, не меняя класс ; сжатый поток | Decorator ; pridať správanie bez zmeny triedy ; komprimovaný prúd
tr Facade ; one simple entrance to a complex system ; "order" button | Facade ; один простой вход в сложную систему ; кнопка «заказать» | Facade ; jednoduchý vstup do zložitého systému ; tlačidlo „objednať“
tr Proxy ; control access to an object ; lazy loading, cache | Proxy ; контролировать доступ к объекту ; ленивая загрузка, кэш | Proxy ; riadiť prístup k objektu ; oneskorené načítanie, cache
tr Composite ; treat a part and a whole alike ; files and folders | Composite ; одинаково работать с частью и целым ; файлы и папки | Composite ; rovnako pracovať s časťou aj celkom ; súbory a priečinky
tr Command ; store an action as an object ; undo | Command ; хранить действие как объект ; отмена действия | Command ; uložiť akciu ako objekt ; krok späť
tr State ; behaviour depends on the state ; order, document | State ; поведение зависит от состояния ; заказ, документ | State ; správanie závisí od stavu ; objednávka, dokument
tr Template Method ; the same steps, different details ; report export | Template Method ; шаги те же, детали разные ; экспорт отчёта | Template Method ; rovnaké kroky, rôzne detaily ; export reportu
h Patterns that look alike | Похожие шаблоны | Podobné vzory
l <b>Strategy / State</b>: a strategy is chosen by the client; states switch themselves as the object lives. | <b>Strategy / State</b>: стратегию выбирает клиент; состояния переключаются сами по ходу жизни объекта. | <b>Strategy / State</b>: stratégiu vyberá klient; stavy sa prepínajú samy počas života objektu.
l <b>Adapter / Decorator / Proxy</b>: an adapter changes the interface, a decorator adds behaviour, a proxy controls access with the same interface. | <b>Adapter / Decorator / Proxy</b>: адаптер меняет интерфейс, декоратор добавляет поведение, прокси контролирует доступ при том же интерфейсе. | <b>Adapter / Decorator / Proxy</b>: adaptér mení rozhranie, dekorátor pridáva správanie, proxy riadi prístup pri rovnakom rozhraní.
l <b>Factory Method / Abstract Factory</b>: one product, or a whole family of products that belong together. | <b>Factory Method / Abstract Factory</b>: один продукт или целое семейство связанных продуктов. | <b>Factory Method / Abstract Factory</b>: jeden produkt, alebo celá rodina súvisiacich produktov.
+ An adapter changes the interface of an existing class to the one the client expects. | Адаптер меняет интерфейс существующего класса на тот, которого ждёт клиент. | Adaptér mení rozhranie existujúcej triedy na také, aké klient očakáva.
- A decorator changes the source code of the class it extends. | Декоратор меняет исходный код расширяемого класса. | Dekorátor mení zdrojový kód triedy, ktorú rozširuje.
> It wraps the object and adds behaviour from outside. | Он оборачивает объект и добавляет поведение снаружи. | Objekt obalí a správanie pridá zvonka.
`);

more('s6', String.raw`
^ Waterfall
d vmodel
p The <b>V-model</b> adds a test level to each phase of the waterfall: the tests are prepared together with the document they check. | <b>V-модель</b> добавляет к каждой фазе водопада свой уровень тестов: тесты готовят вместе с документом, который они проверяют. | <b>V-model</b> pridáva ku každej fáze vodopádu úroveň testov: testy sa pripravujú spolu s dokumentom, ktorý overujú.
th Model ; Main idea ; Good for | Модель ; Главная идея ; Когда подходит | Model ; Hlavná myšlienka ; Vhodný pre
tr Incremental ; deliver in parts ; early use of the most important parts | Инкрементная ; поставка частями ; важное нужно рано | Inkrementálny ; dodávanie po častiach ; skoré použitie najdôležitejšieho
tr Spiral ; risk analysis in every round ; large, risky projects | Спиральная ; анализ рисков на каждом витке ; большие рискованные проекты | Špirálový ; analýza rizík v každom kole ; veľké rizikové projekty
tr Prototyping ; try it, then specify ; unclear requirements | Прототипирование ; сначала попробовать, потом описать ; неясные требования | Prototypovanie ; najprv skúsiť, potom špecifikovať ; nejasné požiadavky
^ Agile and Scrum
l <b>Kanban</b>: work flows across a board and the number of tasks in progress is limited; no sprints. <b>XP</b>: pair programming, tests first (TDD), continuous integration, refactoring. | <b>Kanban</b>: задачи движутся по доске, число начатых ограничено, спринтов нет. <b>XP</b>: парное программирование, сначала тесты (TDD), непрерывная интеграция, рефакторинг. | <b>Kanban</b>: práca prechádza cez tabuľu a počet rozpracovaných úloh je obmedzený; bez šprintov. <b>XP</b>: párové programovanie, najprv testy (TDD), priebežná integrácia, refaktorovanie.
l <b>CI/CD</b>: every change is automatically built and tested (continuous integration) and prepared for release or released (delivery, deployment). | <b>CI/CD</b>: каждое изменение автоматически собирается и тестируется (непрерывная интеграция) и готовится к выпуску или выпускается (delivery, deployment). | <b>CI/CD</b>: každá zmena sa automaticky zostaví a otestuje (priebežná integrácia) a pripraví na vydanie alebo vydá (delivery, deployment).
^ Testing
r unittest
c Input 1..100
c equivalence classes:  < 1      1..100      > 100
c boundary values:      0, 1, 2      99, 100, 101
p <b>Statement coverage</b> needs every line to run, <b>branch coverage</b> every outcome of every condition. 100% branch coverage includes 100% statement coverage, not the other way round. Neither proves that the program has no errors. | <b>Покрытие операторов</b> требует выполнить каждую строку, <b>покрытие ветвей</b> — каждый исход каждого условия. 100% ветвей включает 100% операторов, но не наоборот. Ни то ни другое не доказывает, что ошибок нет. | <b>Pokrytie príkazov</b> vyžaduje vykonať každý riadok, <b>pokrytie vetiev</b> každý výsledok každej podmienky. 100 % vetiev zahŕňa 100 % príkazov, nie naopak. Ani jedno nedokazuje, že program nemá chyby.
^ Management
w cpm
p <b>ES</b> is the earliest and <b>LS</b> the latest start. Slack = LS − ES. Tasks with zero slack form the critical path. | <b>ES</b> — самое раннее начало, <b>LS</b> — самое позднее. Резерв = LS − ES. Задачи с нулевым резервом образуют критический путь. | <b>ES</b> je najskorší a <b>LS</b> najneskorší začiatok. Rezerva = LS − ES. Úlohy s nulovou rezervou tvoria kritickú cestu.
c Risk exposure = probability × loss = 0.2 × 10 000 € = 2 000 €
l <b>Response to risk</b>: avoid, reduce, transfer (insurance, supplier) or accept. | <b>Что делать с риском</b>: избежать, уменьшить, передать (страховка, подрядчик) или принять. | <b>Reakcia na riziko</b>: vyhnúť sa, zmierniť, preniesť (poistenie, dodávateľ) alebo prijať.
l <b>Brooks's law</b>: adding people to a late project makes it later, because they need training and communication grows as n(n − 1)/2. | <b>Закон Брукса</b>: если добавить людей в опаздывающий проект, он опоздает ещё сильнее: их надо обучать, а число связей растёт как n(n − 1)/2. | <b>Brooksov zákon</b>: pridaním ľudí do meškajúceho projektu sa projekt oneskorí ešte viac: treba ich zaučiť a komunikácia rastie ako n(n − 1)/2.
l <b>Maintenance</b>: corrective (errors), adaptive (new environment), perfective (new wishes), preventive (cleaner code). | <b>Сопровождение</b>: корректирующее (ошибки), адаптивное (новая среда), улучшающее (новые пожелания), предупреждающее (чище код). | <b>Údržba</b>: korektívna (chyby), adaptívna (nové prostredie), zdokonaľujúca (nové želania), preventívna (čistejší kód).
`);
