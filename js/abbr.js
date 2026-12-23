// Abbreviations: SHORT[/local form] | full name | meaning en | ru | sk. Each topic page lists the ones it uses.
const ABBR = String.raw`
1NF/1НФ | First Normal Form | every cell holds one atomic value | первая нормальная форма: в каждой ячейке одно неделимое значение | prvá normálna forma: v každej bunke je jedna nedeliteľná hodnota
2NF/2НФ | Second Normal Form | 1NF and no attribute depends on only a part of the key | вторая нормальная форма: 1NF и нет зависимости от части ключа | druhá normálna forma: 1NF a nič nezávisí iba od časti kľúča
3NF/3НФ | Third Normal Form | 2NF and no transitive dependency on the key | третья нормальная форма: 2NF и нет транзитивных зависимостей от ключа | tretia normálna forma: 2NF a žiadna tranzitívna závislosť od kľúča
2PC | Two-Phase Commit | protocol for a common COMMIT of several servers | двухфазная фиксация: протокол общего COMMIT на нескольких серверах | dvojfázové potvrdenie: protokol spoločného COMMIT viacerých serverov
2PL | Two-Phase Locking | first only acquire locks, then only release them | двухфазная блокировка: сначала блокировки только берут, потом только отпускают | dvojfázové zamykanie: najprv sa zámky iba získavajú, potom iba uvoľňujú
ACID | Atomicity, Consistency, Isolation, Durability | the four properties of a transaction | атомарность, согласованность, изолированность, долговечность: четыре свойства транзакции | atomickosť, konzistentnosť, izolovanosť, trvalosť: štyri vlastnosti transakcie
ACK | Acknowledgement | message confirming that data arrived | подтверждение, что данные получены | potvrdenie, že údaje prišli
ADT/АТД | Abstract Data Type | operations and their meaning without the implementation | абстрактный тип данных: операции и их смысл без реализации | abstraktný údajový typ: operácie a ich význam bez implementácie
ALU/АЛУ | Arithmetic Logic Unit | the part of the processor that calculates | арифметико-логическое устройство: часть процессора, которая считает | aritmeticko-logická jednotka: časť procesora, ktorá počíta
AMAT | Average Memory Access Time | hit time + miss rate × miss penalty | среднее время доступа к памяти: время попадания + доля промахов × штраф | priemerný čas prístupu do pamäte: čas zásahu + podiel výpadkov × penalizácia
AP | Availability + Partition tolerance | system that always answers, even with old data | доступность и устойчивость к разделению: система отвечает всегда, даже старыми данными | dostupnosť a odolnosť voči rozdeleniu: systém vždy odpovie, aj starými údajmi
ARM | Advanced RISC Machines | family of RISC processors used in phones | семейство RISC-процессоров, стоят в телефонах | rodina procesorov RISC používaných v telefónoch
ARP | Address Resolution Protocol | finds the MAC address for an IP address in the local network | находит MAC-адрес по IP-адресу в локальной сети | nájde MAC adresu k IP adrese v lokálnej sieti
AVL | Adelson-Velsky and Landis | self-balancing search tree named after its authors | самобалансирующееся дерево поиска, названо по авторам: Адельсон-Вельский и Ландис | samovyvažujúci sa vyhľadávací strom pomenovaný podľa autorov
AVX | Advanced Vector Extensions | vector (SIMD) instructions of x86 processors | векторные (SIMD) команды процессоров x86 | vektorové (SIMD) inštrukcie procesorov x86
BASE | Basically Available, Soft state, Eventual consistency | looser alternative to ACID in NoSQL | в целом доступно, мягкое состояние, согласованность со временем: более свободная замена ACID в NoSQL | v zásade dostupné, mäkký stav, konzistentnosť časom: voľnejšia alternatíva k ACID
BCD | Binary-Coded Decimal | each decimal digit is stored in 4 bits | двоично-десятичный код: каждая десятичная цифра в 4 битах | dvojkovo kódované desiatkové číslo: každá číslica v 4 bitoch
BCNF/НФБК | Boyce–Codd Normal Form | every determinant is a superkey | нормальная форма Бойса–Кодда: каждый детерминант — суперключ | Boyceova–Coddova normálna forma: každý determinant je superkľúč
BFS | Breadth-First Search | graph traversal by levels, uses a queue | обход графа в ширину, по уровням, с очередью | prehľadávanie do šírky po úrovniach, s frontom
BST | Binary Search Tree | smaller keys on the left, larger on the right | двоичное дерево поиска: меньшие ключи слева, большие справа | binárny vyhľadávací strom: menšie kľúče vľavo, väčšie vpravo
CAP | Consistency, Availability, Partition tolerance | theorem: a distributed system cannot guarantee all three | согласованность, доступность, устойчивость к разделению: теорема, что все три сразу невозможны | konzistentnosť, dostupnosť, odolnosť voči rozdeleniu: veta, že všetky tri naraz nemožno zaručiť
CD | Continuous Delivery / Deployment | every change is ready for release or released automatically | непрерывная доставка или развёртывание: изменения автоматически готовы к выпуску или выпускаются | priebežné dodávanie alebo nasadzovanie: zmeny sú automaticky pripravené na vydanie alebo vydané
CI | Continuous Integration | every change is built and tested automatically | непрерывная интеграция: каждое изменение автоматически собирается и тестируется | priebežná integrácia: každá zmena sa automaticky zostaví a otestuje
CISC | Complex Instruction Set Computer | processor with many complex instructions of different length | процессор со сложным набором команд разной длины | procesor so zložitým súborom inštrukcií rôznej dĺžky
CP | Consistency + Partition tolerance | system that refuses to answer rather than give old data | согласованность и устойчивость к разделению: система скорее откажет, чем даст старые данные | konzistentnosť a odolnosť voči rozdeleniu: systém radšej neodpovie, než by dal staré údaje
CPI | Cycles Per Instruction | average number of clock cycles per instruction | среднее число тактов на команду | priemerný počet taktov na inštrukciu
CPU | Central Processing Unit | the processor | центральный процессор | centrálna procesorová jednotka, procesor
CRC | Cyclic Redundancy Check | checksum that detects transmission errors | циклический избыточный код: контрольная сумма для поиска ошибок передачи | cyklický redundantný súčet: odhalí chyby prenosu
CSV | Comma-Separated Values | text file with a table, values separated by commas | текстовый файл с таблицей, значения через запятую | textový súbor s tabuľkou, hodnoty oddelené čiarkami
DCL | Data Control Language | SQL for access rights: GRANT, REVOKE | часть SQL для прав доступа: GRANT, REVOKE | časť SQL pre prístupové práva: GRANT, REVOKE
DDL | Data Definition Language | SQL for structure: CREATE, ALTER, DROP | часть SQL для структуры: CREATE, ALTER, DROP | časť SQL pre štruktúru: CREATE, ALTER, DROP
DFS | Depth-First Search | graph traversal that goes as deep as possible, uses a stack | обход графа в глубину, со стеком или рекурсией | prehľadávanie do hĺbky, so zásobníkom alebo rekurziou
DHCP | Dynamic Host Configuration Protocol | gives computers their IP address automatically | автоматически выдаёт компьютерам IP-адреса | automaticky prideľuje počítačom IP adresy
DMA | Direct Memory Access | a controller moves data to memory without the CPU | прямой доступ к памяти: контроллер переносит данные без процессора | priamy prístup do pamäte: radič prenáša údaje bez procesora
DML | Data Manipulation Language | SQL for data: SELECT, INSERT, UPDATE, DELETE | часть SQL для данных: SELECT, INSERT, UPDATE, DELETE | časť SQL pre údaje: SELECT, INSERT, UPDATE, DELETE
DNS | Domain Name System | turns names of servers into IP addresses | превращает имена сайтов в IP-адреса | prekladá mená serverov na IP adresy
DRAM | Dynamic Random-Access Memory | main memory made of capacitors, needs refresh | динамическая память на конденсаторах, требует регенерации; основная память | dynamická pamäť s kondenzátormi, treba ju obnovovať; hlavná pamäť
DSP | Digital Signal Processor | processor specialised in sound, radio, images | процессор для обработки сигналов: звук, радио, изображение | procesor na spracovanie signálov: zvuk, rádio, obraz
EAT | Effective Access Time | average memory access time including the TLB | эффективное время доступа к памяти с учётом TLB | efektívny čas prístupu do pamäte vrátane TLB
ER | Entity–Relationship | model of data as entities and relationships | модель «сущность–связь» | model entít a vzťahov
ES | Earliest Start | the earliest moment a task can begin | самое раннее начало задачи | najskorší možný začiatok úlohy
EX | Execute | pipeline stage: the ALU calculates | ступень конвейера: выполнение в АЛУ | stupeň zreťazenia: výpočet v ALU
FIFO | First In, First Out | the one that came first leaves first (queue) | первым пришёл — первым вышел (очередь) | prvý dnu, prvý von (front)
FK | Foreign Key | column that refers to the key of another table | внешний ключ: ссылка на ключ другой таблицы | cudzí kľúč: odkaz na kľúč inej tabuľky
GHz | Gigahertz | 10⁹ cycles per second | гигагерц: 10⁹ тактов в секунду | gigahertz: 10⁹ taktov za sekundu
GPU | Graphics Processing Unit | graphics processor with many simple cores | графический процессор с множеством простых ядер | grafický procesor s množstvom jednoduchých jadier
GUI | Graphical User Interface | windows, buttons and other visual controls | графический интерфейс: окна, кнопки | grafické používateľské rozhranie: okná, tlačidlá
HTTP | Hypertext Transfer Protocol | protocol of the web, port 80 | протокол передачи веб-страниц, порт 80 | protokol na prenos webových stránok, port 80
HTTPS | HTTP Secure | HTTP encrypted with TLS, port 443 | HTTP с шифрованием TLS, порт 443 | HTTP šifrované pomocou TLS, port 443
I²C | Inter-Integrated Circuit | two-wire bus for chips and sensors | двухпроводная шина для микросхем и датчиков | dvojvodičová zbernica pre čipy a senzory
ICMP | Internet Control Message Protocol | network error messages and ping | служебные сообщения сети и ping | servisné správy siete a ping
ID | Identifier; in a pipeline: Instruction Decode | unique number of a record; the pipeline stage that decodes | уникальный номер записи; в конвейере — ступень декодирования команды | jedinečné číslo záznamu; v zreťazení stupeň dekódovania inštrukcie
IEEE | Institute of Electrical and Electronics Engineers | organisation that publishes technical standards | институт инженеров, выпускает технические стандарты | inštitút, ktorý vydáva technické normy
IF | Instruction Fetch | pipeline stage: the instruction is read from memory (in code, if is a condition) | ступень конвейера: чтение команды из памяти (в коде if — условие) | stupeň zreťazenia: načítanie inštrukcie z pamäte (v kóde je if podmienka)
IP | Internet Protocol | addressing and delivery of packets between networks | адресация и доставка пакетов между сетями | adresovanie a doručovanie paketov medzi sieťami
IPv4 | Internet Protocol version 4 | addresses of 32 bits | IP версии 4: адреса по 32 бита | IP verzie 4: 32-bitové adresy
IPv6 | Internet Protocol version 6 | addresses of 128 bits | IP версии 6: адреса по 128 битов | IP verzie 6: 128-bitové adresy
IR | Instruction Register | holds the instruction being executed | регистр команд: хранит текущую команду | register inštrukcie: obsahuje aktuálnu inštrukciu
IRET | Interrupt Return | instruction that returns from an ISR | команда возврата из обработчика прерывания | inštrukcia návratu z obsluhy prerušenia
IRQ | Interrupt Request | signal by which a device asks for attention | запрос прерывания: сигнал от устройства | žiadosť o prerušenie: signál od zariadenia
ISA | Instruction Set Architecture | what the programmer sees: instructions, registers, addressing | архитектура набора команд: то, что видит программист | architektúra inštrukčného súboru: to, čo vidí programátor
ISR | Interrupt Service Routine | program that handles an interrupt | обработчик прерывания | obslužný program prerušenia
JSON | JavaScript Object Notation | text format for structured data | текстовый формат структурированных данных | textový formát štruktúrovaných údajov
KB/КБ | Kilobyte | about a thousand bytes; for memory 1024 | килобайт: около тысячи байт, для памяти 1024 | kilobajt: približne tisíc bajtov, pri pamäti 1024
LIFO | Last In, First Out | the one that came last leaves first (stack) | последним пришёл — первым вышел (стек) | posledný dnu, prvý von (zásobník)
LRU | Least Recently Used | throw out the page not used for the longest time | вытеснить страницу, которую дольше всех не использовали | vyhodiť stránku, ktorá sa najdlhšie nepoužila
LS | Latest Start | the latest start that does not delay the project | самое позднее начало, которое не задержит проект | najneskorší začiatok, ktorý nezdrží projekt
MAC | Media Access Control | hardware address of a network card, 48 bits | аппаратный адрес сетевой карты, 48 битов | hardvérová adresa sieťovej karty, 48 bitov
MAR | Memory Address Register | address that the processor is asking for | регистр адреса памяти | register adresy pamäte
MB/МБ | Megabyte | about a million bytes; for memory 1024² | мегабайт: около миллиона байт, для памяти 1024² | megabajt: približne milión bajtov, pri pamäti 1024²
MDR | Memory Data Register | data going to or from memory | регистр данных памяти | register údajov pamäte
MEM | Memory access | pipeline stage: reading or writing memory | ступень конвейера: обращение к памяти | stupeň zreťazenia: prístup do pamäte
MESI | Modified, Exclusive, Shared, Invalid | protocol that keeps caches of several cores consistent | изменена, исключительная, разделяемая, недействительна: протокол согласования кэшей | zmenený, výlučný, zdieľaný, neplatný: protokol koherencie cache
MIMD | Multiple Instruction, Multiple Data | many processors, each with its own program and data | много потоков команд и данных: ядра, кластеры | viac tokov inštrukcií aj údajov: jadrá, klastre
MIPS | Million Instructions Per Second | measure of speed; also the name of a RISC processor | миллион команд в секунду; также название RISC-процессора | milión inštrukcií za sekundu; aj názov procesora RISC
MISD | Multiple Instruction, Single Data | several programs work on the same data, rare | много потоков команд, один поток данных; редкость | viac tokov inštrukcií, jeden tok údajov; zriedkavé
MMU | Memory Management Unit | hardware that translates virtual addresses | блок управления памятью: переводит виртуальные адреса | jednotka správy pamäte: prekladá virtuálne adresy
MPI | Message Passing Interface | standard for messages between nodes of a cluster | стандарт обмена сообщениями между узлами кластера | štandard výmeny správ medzi uzlami klastra
MVC | Model–View–Controller | divides an application into data, display and control | модель–представление–контроллер: данные, отображение, управление | model–pohľad–ovládač: údaje, zobrazenie, riadenie
MVCC | Multi-Version Concurrency Control | the database keeps several versions of a row | управление параллельностью через несколько версий строки | riadenie súbežnosti pomocou viacerých verzií riadka
NaN | Not a Number | result of an undefined operation such as 0/0 | «не число»: результат неопределённой операции, например 0/0 | „nie je číslo“: výsledok nedefinovanej operácie, napríklad 0/0
NAT | Network Address Translation | replaces private addresses by a public one | замена частных адресов на публичный | preklad súkromných adries na verejnú
NMI | Non-Maskable Interrupt | interrupt that software cannot disable | немаскируемое прерывание: программно не отключается | nemaskovateľné prerušenie: softvér ho nemôže zakázať
NoSQL | Not only SQL | databases with another model than relational tables | «не только SQL»: базы с нереляционной моделью | „nielen SQL“: databázy s iným než relačným modelom
NP | Nondeterministic Polynomial time | problems whose solution can be checked quickly | недетерминированное полиномиальное время: решение можно быстро проверить | nedeterministický polynomiálny čas: riešenie sa dá rýchlo overiť
NTP | Network Time Protocol | synchronises clocks over a network | синхронизация часов по сети | synchronizácia hodín cez sieť
NUMA | Non-Uniform Memory Access | shared memory, but the local part is faster | неравномерный доступ к памяти: локальная быстрее удалённой | nerovnomerný prístup do pamäte: lokálna je rýchlejšia
NVMe | Non-Volatile Memory Express | fast protocol for SSDs over PCI Express | быстрый протокол для SSD через PCI Express | rýchly protokol pre SSD cez PCI Express
OPT | Optimal replacement | throw out the page needed furthest in the future; only for comparison | оптимальный алгоритм: вытеснить страницу, которая понадобится позже всех; только для сравнения | optimálny algoritmus: vyhodiť stránku potrebnú najneskôr; iba na porovnanie
OS/ОС | Operating System | program that manages the computer and other programs | операционная система: управляет компьютером и программами | operačný systém: riadi počítač a programy
OSI | Open Systems Interconnection | network model with 7 layers | модель взаимодействия открытых систем, 7 уровней | sieťový model so 7 vrstvami
PC/ПК | Program Counter; also Personal Computer | register with the address of the next instruction; or an ordinary computer | счётчик команд: адрес следующей команды; также персональный компьютер (ПК) | počítadlo inštrukcií: adresa ďalšej inštrukcie; aj osobný počítač
PCI | Peripheral Component Interconnect | bus for expansion cards; today PCI Express | шина для плат расширения, сегодня PCI Express | zbernica pre rozširujúce karty, dnes PCI Express
PDF | Portable Document Format | document that looks the same everywhere | формат документа, который везде выглядит одинаково | formát dokumentu, ktorý vyzerá všade rovnako
PIN | Personal Identification Number | secret number of a card | личный секретный код карты | osobné identifikačné číslo karty
PK | Primary Key | the chosen unique key of a table | первичный ключ таблицы | primárny kľúč tabuľky
RAID | Redundant Array of Independent Disks | several disks working as one | избыточный массив независимых дисков: несколько дисков как один | redundantné pole nezávislých diskov: viac diskov ako jeden
RAW | Read After Write | true dependence: reads what the previous one writes | чтение после записи: истинная зависимость | čítanie po zápise: skutočná závislosť
RISC | Reduced Instruction Set Computer | processor with simple instructions of equal length | процессор с сокращённым набором простых команд одной длины | procesor s redukovaným súborom jednoduchých inštrukcií rovnakej dĺžky
SAT | Boolean Satisfiability | can a logical formula be true? The first known NP-complete problem | выполнимость логической формулы, первая известная NP-полная задача | splniteľnosť logickej formuly, prvý známy NP-úplný problém
SATA | Serial ATA (Serial Advanced Technology Attachment) | interface for connecting disks | последовательный интерфейс для подключения дисков | sériové rozhranie na pripojenie diskov
SIMD | Single Instruction, Multiple Data | one instruction works on many data items | одна команда, много данных | jedna inštrukcia, veľa údajov
SISD | Single Instruction, Single Data | classic processor with one core | одна команда, одни данные: классический одноядерный процессор | jedna inštrukcia, jeden údaj: klasický jednojadrový procesor
SMP | Symmetric Multiprocessing | equal processors share one memory | симметричная многопроцессорность: равноправные процессоры с общей памятью | symetrický multiprocesor: rovnocenné procesory so spoločnou pamäťou
SMTP | Simple Mail Transfer Protocol | sending e-mail, port 25 | отправка почты, порт 25 | odosielanie e-mailov, port 25
SOLID | Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion | five principles of object design | пять принципов объектного проектирования | päť princípov objektového návrhu
SP | Stack Pointer | register with the address of the top of the stack | указатель вершины стека | ukazovateľ na vrchol zásobníka
SPI | Serial Peripheral Interface | fast four-wire bus for chips | быстрая четырёхпроводная шина для микросхем | rýchla štvorvodičová zbernica pre čipy
SQL | Structured Query Language | language of relational databases | структурированный язык запросов к реляционным базам | štruktúrovaný dopytovací jazyk relačných databáz
SRAM | Static Random-Access Memory | fast memory without refresh, used for caches | статическая память без регенерации, используется в кэше | statická pamäť bez obnovovania, používa sa v cache
SSD | Solid-State Drive | disk without moving parts | твердотельный накопитель, без подвижных частей | disk bez pohyblivých častí
SSE | Streaming SIMD Extensions | older vector instructions of x86 | более старые векторные команды x86 | staršie vektorové inštrukcie x86
SSH | Secure Shell | encrypted remote control of a computer, port 22 | защищённое удалённое управление, порт 22 | šifrované vzdialené ovládanie, port 22
SYN | Synchronise | first message when TCP opens a connection | синхронизация: первое сообщение при открытии TCP-соединения | synchronizácia: prvá správa pri otváraní spojenia TCP
TCL | Transaction Control Language | SQL for transactions: COMMIT, ROLLBACK | часть SQL для транзакций: COMMIT, ROLLBACK | časť SQL pre transakcie: COMMIT, ROLLBACK
TCP | Transmission Control Protocol | reliable transport with a connection | надёжная передача с установкой соединения | spoľahlivý prenos s nadviazaním spojenia
TDD | Test-Driven Development | write a failing test first, then the code | разработка через тестирование: сначала тест, потом код | vývoj riadený testami: najprv test, potom kód
TLB | Translation Lookaside Buffer | cache of recent page translations | кэш последних переводов страниц в кадры | cache posledných prekladov stránok na rámce
TLS | Transport Layer Security | encrypts network communication | шифрование сетевого обмена | šifrovanie sieťovej komunikácie
UART | Universal Asynchronous Receiver–Transmitter | simple serial line without a common clock | простая последовательная линия без общего такта | jednoduchá sériová linka bez spoločného taktu
UDP | User Datagram Protocol | fast transport without a connection or guarantee | быстрая передача без соединения и гарантий | rýchly prenos bez spojenia a záruky
UMA | Uniform Memory Access | all processors reach memory equally fast | равномерный доступ к памяти для всех процессоров | rovnomerný prístup do pamäte pre všetky procesory
UML | Unified Modeling Language | standard notation for software diagrams | унифицированный язык моделирования: стандарт диаграмм ПО | zjednotený modelovací jazyk: štandard softvérových diagramov
USB | Universal Serial Bus | common connector for devices | универсальная последовательная шина | univerzálna sériová zbernica
WAL | Write-Ahead Logging | the log is written before the data | запись в журнал раньше данных | zápis do logu pred údajmi
WAR | Write After Read | name dependence, removed by renaming registers | запись после чтения: зависимость по имени | zápis po čítaní: závislosť podľa mena
WAW | Write After Write | two writes to one register must keep their order | запись после записи: порядок двух записей | zápis po zápise: poradie dvoch zápisov
WB | Write Back | pipeline stage: the result goes to a register | ступень конвейера: запись результата в регистр | stupeň zreťazenia: zápis výsledku do registra
WBS | Work Breakdown Structure | the project divided into smaller and smaller tasks | иерархическая структура работ: проект разбит на мелкие задачи | hierarchická štruktúra prác: projekt rozdelený na menšie úlohy
XOR | Exclusive OR | 1 when the two bits differ | исключающее ИЛИ: 1, если биты разные | exkluzívne ALEBO: 1, keď sa bity líšia
XP | Extreme Programming | agile method: pairs, tests first, frequent releases | экстремальное программирование: пары, сначала тесты, частые выпуски | extrémne programovanie: páry, najprv testy, časté vydania
DB/БД | Database | organised collection of data | база данных | databáza
CU/УУ | Control Unit | directs the other parts of the processor | устройство управления: руководит остальными частями процессора | riadiaca jednotka: riadi ostatné časti procesora
`.trim().split('\n').map(line => { const [a, full, ...def] = line.split(' | '); return {names: a.split('/'), full, def: L(...def)}; });

// Abbreviations that occur in the texts of a topic, in alphabetical order.
const abbrOf = id => TOPICS[id].abbr ??= (() => {
  const t = TOPICS[id], words = new Set(JSON.stringify([t.title, t.theory, t.terms, t.yes, t.no, t.quiz, t.pools]).replace(/<[^>]+>/g, ' ').match(/[\p{L}\d²]+/gu).flatMap(w => [w, w.replace(/s$/, '')]));
  return ABBR.filter(x => x.names.some(n => words.has(n)));
})();
