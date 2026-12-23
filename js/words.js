// New words in plain language, shown where a topic uses them for the first time (found by the English text).
// [topics:]word/other forms | ru | sk | meaning en | ru | sk
const WORDS = String.raw`
bus | шина | zbernica | shared wires along which parts of a computer send data to each other | общие провода, по которым части компьютера передают друг другу данные | spoločné vodiče, ktorými si časti počítača posielajú údaje
instruction | команда (инструкция) | inštrukcia | one elementary order for the processor: add, load, jump | одно элементарное указание процессору: сложить, загрузить, перейти | jeden základný príkaz pre procesor: sčítaj, načítaj, skoč
control unit | устройство управления | riadiaca jednotka | the "conductor" of the processor: tells the other parts what to do and when | «дирижёр» процессора: говорит остальным частям, что и когда делать | „dirigent“ procesora: hovorí ostatným častiam, čo a kedy majú robiť
program counter | счётчик команд | počítadlo inštrukcií | remembers the address of the instruction to be done next, like a bookmark | помнит адрес следующей команды, как закладка в книге | pamätá si adresu ďalšej inštrukcie, ako záložka v knihe
bottleneck | узкое место | úzke hrdlo | the slowest part, which holds back everything else | самая медленная часть, которая тормозит всё остальное | najpomalšia časť, ktorá brzdí všetko ostatné
cache/caches | кэш | cache (vyrovnávacia pamäť) | small fast memory with copies of what is needed most often | маленькая быстрая память с копиями того, что нужно чаще всего | malá rýchla pamäť s kópiami toho, čo treba najčastejšie
clock | тактовый сигнал | hodinový signál | regular electrical ticking that sets the pace of the processor | равномерное «тиканье», задающее темп процессору | pravidelné „tikanie“, ktoré určuje tempo procesora
frequency | частота | frekvencia | how many ticks happen in one second | сколько тактов происходит за секунду | koľko taktov prebehne za sekundu
instruction stream/data stream | поток команд / данных | tok inštrukcií / údajov | a sequence of instructions (or data) processed one after another | последовательность команд (или данных), обрабатываемых друг за другом | postupnosť inštrukcií (alebo údajov) spracúvaných za sebou
core/single-core/multicore | ядро | jadro | an independent processor inside one chip | самостоятельный процессор внутри одной микросхемы | samostatný procesor vnútri jedného čipu
a1,a7,d7:cluster | кластер | klaster | many computers connected so that they work as one | много компьютеров, соединённых так, что они работают как один | veľa počítačov spojených tak, že pracujú ako jeden
vector instructions | векторные команды | vektorové inštrukcie | instructions that process a whole row of numbers at once | команды, обрабатывающие сразу целый ряд чисел | inštrukcie, ktoré spracujú naraz celý rad čísel
fault-tolerant/fault tolerance | отказоустойчивость | odolnosť proti poruchám | the system keeps working although a part has failed | система продолжает работать, хотя какая-то часть сломалась | systém funguje ďalej, aj keď sa niektorá časť pokazí
redundant | избыточный (с дублированием) | redundantný (zdvojený) | having spare copies in case one fails | с запасными копиями на случай поломки | so záložnými kópiami pre prípad poruchy
microcontroller | микроконтроллер | mikrokontrolér | a tiny complete computer on one chip, for example in a washing machine | крошечный компьютер на одной микросхеме, например в стиральной машине | malý úplný počítač na jednom čipe, napríklad v práčke
weighted average | взвешенное среднее | vážený priemer | an average in which frequent things count more | среднее, в котором частое влияет сильнее | priemer, v ktorom časté veci vážia viac
assembly | ассемблер | asembler | text notation of processor instructions | запись команд процессора словами | textový zápis inštrukcií procesora
logic gate/logic gates | логический вентиль | logické hradlo | a tiny circuit that computes AND, OR, NOT | крошечная схема, вычисляющая И, ИЛИ, НЕ | maličký obvod, ktorý počíta AND, OR, NOT
transistor | транзистор | tranzistor | an electronic switch, the smallest building block of a chip | электронный выключатель, самый мелкий «кирпичик» микросхемы | elektronický spínač, najmenší stavebný prvok čipu
integrated circuit | интегральная схема | integrovaný obvod | many transistors on one small plate; a chip | много транзисторов на одной пластинке, то есть микросхема | veľa tranzistorov na jednej doštičke, čiže čip
vacuum tubes | электронные лампы | elektrónky | large glass switches used before transistors | большие стеклянные «выключатели» до появления транзисторов | veľké sklenené spínače používané pred tranzistormi
embedded | встроенный | vstavaný | a computer hidden inside a device: a car, a microwave | компьютер, спрятанный внутри устройства: машины, микроволновки | počítač ukrytý v zariadení: v aute, v mikrovlnke
analogue | аналоговый | analógový | works with smoothly changing values, not only 0 and 1 | работает с плавно меняющимися величинами, а не только с 0 и 1 | pracuje s plynule sa meniacimi hodnotami, nielen s 0 a 1
bit | бит | bit | the smallest piece of information: 0 or 1 | самая маленькая единица информации: 0 или 1 | najmenšia jednotka informácie: 0 alebo 1
byte | байт | bajt | eight bits | восемь битов | osem bitov
hexadecimal | шестнадцатеричная система | hexadecimálna sústava | writing numbers with 16 digits, 0–9 and A–F; a short form of binary | запись чисел 16 цифрами, 0–9 и A–F; короткая форма двоичной | zápis čísel 16 číslicami, 0–9 a A–F; skrátená forma dvojkovej
octal | восьмеричная система | oktálová sústava | writing numbers with the digits 0–7 | запись чисел цифрами 0–7 | zápis čísel číslicami 0–7
remainder | остаток | zvyšok | what is left after division: 7 : 2 = 3, remainder 1 | что остаётся после деления: 7 : 2 = 3, остаток 1 | čo ostane po delení: 7 : 2 = 3, zvyšok 1
absolute value | модуль числа | absolútna hodnota | the number without its sign: for −5 it is 5 | число без знака: для −5 это 5 | číslo bez znamienka: pre −5 je to 5
invert | инвертировать | invertovať | change every 0 to 1 and every 1 to 0 | заменить каждый 0 на 1, а каждую 1 на 0 | zmeniť každú 0 na 1 a každú 1 na 0
operand | операнд | operand | the value an operation works with: in 2 + 3 they are 2 and 3 | значение, над которым идёт операция: в 2 + 3 это 2 и 3 | hodnota, s ktorou operácia pracuje: v 2 + 3 sú to 2 a 3
sign bit | знаковый бит | znamienkový bit | the leftmost bit: 0 means plus, 1 means minus | самый левый бит: 0 — плюс, 1 — минус | bit úplne vľavo: 0 je plus, 1 je mínus
unsigned | беззнаковый | bez znamienka | only zero and positive numbers | только ноль и положительные числа | iba nula a kladné čísla
floating point/floating-point | плавающая точка | pohyblivá rádová čiarka | storing fractions like scientific notation: 6.5 = 1.625 · 2² | хранение дробей как в научной записи: 6.5 = 1.625 · 2² | ukladanie zlomkov ako vo vedeckom zápise: 6.5 = 1.625 · 2²
single precision/double precision | одинарная / двойная точность | jednoduchá / dvojitá presnosť | a fraction stored in 32 / 64 bits; more bits, more exact | дробь в 32 / 64 битах; чем больше битов, тем точнее | zlomok v 32 / 64 bitoch; viac bitov, vyššia presnosť
bias | смещение | posun | a constant added so that the stored value is never negative | константа, которую прибавляют, чтобы хранить только неотрицательные числа | konštanta, ktorú pripočítame, aby uložená hodnota nebola záporná
a2:tolerance | допуск | tolerancia | a tiny allowed difference when comparing | крошечная разница, которую разрешаем при сравнении | maličký povolený rozdiel pri porovnaní
least significant | младший (разряд) | najmenej významný | the part with the smallest value: in 123 it is 3 | часть с наименьшим весом: в 123 это 3 | časť s najmenšou váhou: v 123 je to 3
a2:mask | маска | maska | a pattern of bits that says which bits we are interested in | набор битов, показывающий, какие биты нам нужны | vzor bitov, ktorý hovorí, ktoré bity nás zaujímajú
register/registers | регистр | register | a tiny, very fast storage place right inside the processor | крошечная сверхбыстрая ячейка прямо внутри процессора | maličké, veľmi rýchle miesto priamo v procesore
decode/decodes | декодировать | dekódovať | find out what the instruction means | понять, что означает команда | zistiť, čo inštrukcia znamená
hardwired | «жёстко» собранный из схем | obvodový (pevne zapojený) | built directly from circuits: fast but cannot be changed | сделан прямо из схем: быстро, но изменить нельзя | postavený priamo z obvodov: rýchly, ale nemeniteľný
microprogrammed | микропрограммный | mikroprogramový | controlled by a tiny inner program | управляется маленькой внутренней программой | riadený malým vnútorným programom
flags | флаги | príznaky | single bits with news about the last result: zero, negative, carry | отдельные биты с сообщением о последнем результате: ноль, минус, перенос | jednotlivé bity so správou o poslednom výsledku: nula, záporné, prenos
a3,a6,d2,d3,s2:stack | стек | zásobník | a pile: the last thing put on top is taken first | стопка: последнее, что положили сверху, берут первым | kôpka: čo sa položí posledné, berie sa prvé
pipeline | конвейер | zreťazené spracovanie | like a factory line: the next instruction starts before the previous one is finished | как на заводе: следующая команда начинается до окончания предыдущей | ako pás v továrni: ďalšia inštrukcia začne skôr, než predchádzajúca skončí
latency | задержка | latencia (oneskorenie) | how long one thing takes from start to end | сколько времени занимает одно действие от начала до конца | ako dlho trvá jedna vec od začiatku do konca
throughput | пропускная способность | priepustnosť | how much work is finished per second | сколько работы завершается за секунду | koľko práce sa dokončí za sekundu
hazard | конфликт (hazard) | hazard | a situation in which the next instruction cannot continue yet | ситуация, когда следующая команда пока не может идти дальше | situácia, keď ďalšia inštrukcia ešte nemôže pokračovať
dependence/dependences | зависимость | závislosť | one instruction needs something from another | одна команда нуждается в чём-то от другой | jedna inštrukcia potrebuje niečo od druhej
register renaming | переименование регистров | premenovanie registrov | the processor secretly uses another free register so that instructions do not wait | процессор незаметно берёт другой свободный регистр, чтобы команды не ждали | procesor potajme použije iný voľný register, aby inštrukcie nečakali
a3:jump | переход | skok | the program continues at another place, not at the next line | программа продолжается с другого места, а не со следующей строки | program pokračuje na inom mieste, nie na ďalšom riadku
stall/lost cycle/stalls | простой, потерянный такт | pozastavenie | a cycle in which nothing useful is done | такт, в котором не сделано ничего полезного | takt, v ktorom sa neurobí nič užitočné
a3,a4:offset | смещение | posun (offset) | how many steps from the beginning: "the 5th byte of the block" | сколько шагов от начала: «5-й байт блока» | koľko krokov od začiatku: „5. bajt bloku“
hierarchy | иерархия | hierarchia | ordering by levels, from the fastest to the largest | расположение по уровням, от самого быстрого к самому большому | usporiadanie do úrovní, od najrýchlejšej po najväčšiu
locality | локальность | lokalita | programs like to return to the same places in memory | программы любят возвращаться к одним и тем же местам памяти | programy sa rady vracajú na tie isté miesta v pamäti
a4:block | блок | blok | a piece of memory that is always copied as a whole, for example 64 bytes | кусок памяти, который копируют только целиком, например 64 байта | kus pamäte, ktorý sa kopíruje vždy celý, napríklad 64 bajtov
a4:miss/misses/miss rate | промах | výpadok (miss) | what we look for is not in the fast memory, we have to go to the slow one | нужного нет в быстрой памяти, приходится идти в медленную | hľadané nie je v rýchlej pamäti, treba ísť do pomalej
a4:hit/hit time | попадание | zásah (hit) | what we look for is already in the fast memory | нужное уже есть в быстрой памяти | hľadané už je v rýchlej pamäti
associative | ассоциативный | asociatívny | a block may be stored in several places, and all of them are searched | блок может лежать в нескольких местах, и поиск идёт по всем | blok môže byť na viacerých miestach a prehľadajú sa všetky
evicted | вытеснен | vyradený | thrown out to make room for something new | выброшен, чтобы освободить место новому | vyhodený, aby sa uvoľnilo miesto
dirty | «грязный» (изменённый) | „špinavý“ (zmenený) | changed or not confirmed yet, so it differs from the official copy | изменён или ещё не подтверждён, поэтому отличается от официальной копии | zmenený alebo ešte nepotvrdený, preto sa líši od oficiálnej kópie
a4,a6:process | процесс | proces | a running program | запущенная программа | spustený program
address space | адресное пространство | adresný priestor | all the addresses a program may use, like its own map | все адреса, которыми может пользоваться программа, её собственная «карта» | všetky adresy, ktoré môže program použiť, jeho vlastná „mapa“
page table | таблица страниц | tabuľka stránok | a list saying where each page of the program really lies | список, где на самом деле лежит каждая страница программы | zoznam, kde sa každá stránka programu naozaj nachádza
a4,a6:page/pages | страница | stránka | a piece of the program's memory of fixed size, usually 4 KB | кусок памяти программы одинакового размера, обычно 4 КБ | kus pamäte programu s pevnou veľkosťou, zvyčajne 4 KB
a4:frame/frames | кадр (фрейм) | rámec | a place in real memory into which exactly one page fits | место в реальной памяти, куда помещается ровно одна страница | miesto v skutočnej pamäti, do ktorého sa zmestí práve jedna stránka
kernel | ядро ОС | jadro OS | the main part of the operating system, with full rights | главная часть операционной системы, с полными правами | hlavná časť operačného systému s plnými právami
a4,a6:exception | исключение | výnimka | an unusual situation or error that interrupts normal work | необычная ситуация или ошибка, прерывающая обычную работу | neobvyklá situácia alebo chyba, ktorá preruší bežnú prácu
fragmentation | фрагментация | fragmentácia | memory is wasted in small unused gaps | память теряется в мелких неиспользуемых промежутках | pamäť sa stráca v malých nevyužitých medzerách
segmentation | сегментация | segmentácia | memory divided into parts of different length by meaning: code, data, stack | деление памяти на части разной длины по смыслу: код, данные, стек | rozdelenie pamäte na rôzne dlhé časti podľa významu: kód, údaje, zásobník
flip-flop | триггер | preklápací obvod | a circuit that holds one bit as long as it has power | схема, хранящая один бит, пока есть питание | obvod, ktorý drží jeden bit, kým má napájanie
capacitor | конденсатор | kondenzátor | stores a small electric charge, like a tiny leaking battery | хранит маленький заряд, как крошечная протекающая батарейка | uchováva malý náboj, ako maličká vybíjajúca sa batéria
refresh | регенерация | obnovovanie | writing the same data again before it fades | повторная запись данных, пока они не пропали | opätovný zápis údajov skôr, než zmiznú
a5,a6:controller | контроллер | radič | a small circuit that controls one device for the processor | небольшая схема, которая управляет устройством вместо процессора | malý obvod, ktorý riadi zariadenie namiesto procesora
polling | опрос | dopytovanie (polling) | asking again and again "are you ready?" | раз за разом спрашивать «готово?» | opakovane sa pýtať „je to hotové?“
memory-mapped | отображённый в память | mapovaný do pamäte | the device looks like ordinary memory cells to the program | устройство выглядит для программы как обычные ячейки памяти | zariadenie vyzerá pre program ako bežné pamäťové bunky
cycle stealing | захват цикла | kradnutie cyklov | the controller borrows the bus for a moment, one word at a time | контроллер ненадолго занимает шину, по одному слову | radič si na chvíľu požičia zbernicu, po jednom slove
burst | пакетный режим | dávkový režim (burst) | a whole block is sent at once without a pause | целый блок передаётся сразу, без пауз | celý blok sa pošle naraz bez prestávky
serial | последовательный | sériový | bits go one after another along one line | биты идут друг за другом по одной линии | bity idú za sebou jednou linkou
hot plug | горячее подключение | pripojenie za chodu | can be plugged in while the computer is running | можно подключать при включённом компьютере | možno pripojiť pri zapnutom počítači
isochronous | изохронный | izochrónny | regular delivery in time, lost pieces are not repeated: sound, video | доставка точно по времени, потерянное не повторяют: звук, видео | pravidelné doručovanie v čase, stratené sa neopakuje: zvuk, video
full duplex | полный дуплекс | plný duplex | both sides can send at the same time, like a phone call | обе стороны передают одновременно, как в разговоре по телефону | obe strany môžu vysielať naraz, ako pri telefonovaní
lanes | линии (lanes) | linky (lanes) | independent paths; more of them carry more data | независимые дорожки: чем их больше, тем больше данных | nezávislé dráhy; viac dráh prenesie viac údajov
rotational delay | задержка вращения | rotačné oneskorenie | waiting until the right place on the disk turns under the head | ожидание, пока нужное место диска подъедет под головку | čakanie, kým sa správne miesto disku otočí pod hlavu
seek | перемещение головки | vystavenie hlavy | moving the disk head to the right track | движение головки диска к нужной дорожке | presun hlavy disku na správnu stopu
asynchronous | асинхронный | asynchrónny | without a common rhythm; the sender does not wait | без общего ритма; отправитель не ждёт | bez spoločného rytmu; odosielateľ nečaká
synchronous | синхронный | synchrónny | in a common rhythm; the caller waits for the answer | в общем ритме; вызывающий ждёт ответа | v spoločnom rytme; volajúci čaká na odpoveď
striping | чередование (striping) | prekladanie (striping) | data cut into strips spread over several disks | данные нарезаны полосками по нескольким дискам | údaje narezané na pásy rozložené na viac diskov
mirroring | зеркалирование | zrkadlenie | the same data on two disks | одни и те же данные на двух дисках | rovnaké údaje na dvoch diskoch
parity | чётность (контрольные данные) | parita | extra data from which a lost part can be calculated | дополнительные данные, по которым можно вычислить потерянное | údaje navyše, z ktorých sa dá dopočítať stratená časť
interrupt/interrupts | прерывание | prerušenie | "stop for a moment, something happened" — like a doorbell for the processor | «отвлекись, что-то случилось» — как дверной звонок для процессора | „na chvíľu prestaň, niečo sa stalo“ — ako zvonček pre procesor
vector table | таблица векторов | tabuľka vektorov | a list: interrupt number → address of the program that serves it | список: номер прерывания → адрес программы, которая его обслужит | zoznam: číslo prerušenia → adresa programu, ktorý ho obslúži
masked/maskable | маскируемое | maskovateľné | can be temporarily switched off | можно временно отключить | možno dočasne vypnúť
nested interrupts | вложенные прерывания | vnorené prerušenia | an interrupt interrupts another interrupt | прерывание прерывает другое прерывание | prerušenie preruší iné prerušenie
a6:context | контекст | kontext | contents of the registers, needed to continue the program later | содержимое регистров, нужное, чтобы потом продолжить программу | obsah registrov potrebný na neskoršie pokračovanie programu
system call | системный вызов | systémové volanie | the program asks the operating system for a service: open a file | программа просит услугу у операционной системы: открыть файл | program žiada operačný systém o službu: otvoriť súbor
breakpoint | точка останова | breakpoint (bod zastavenia) | a place where the program stops so that we can look for an error | место, где программа останавливается, чтобы искать ошибку | miesto, kde sa program zastaví, aby sme hľadali chybu
multitasking | многозадачность | multitasking | several programs run "at once" because they switch quickly | несколько программ работают «сразу», потому что быстро переключаются | viac programov beží „naraz“, lebo sa rýchlo striedajú
a7,d6,d7,s3:node/nodes | узел | uzol | one computer in a network or cluster | один компьютер в сети или кластере | jeden počítač v sieti alebo klastri
d3:node/nodes | узел | uzol | one element of a tree or graph | один элемент дерева или графа | jeden prvok stromu alebo grafu
coherence | когерентность | koherencia | all caches agree on the value of the same address | все кэши согласны, какое значение лежит по адресу | všetky cache sa zhodujú na hodnote tej istej adresy
snooping | подслушивание шины | odpočúvanie zbernice | each cache watches what the others do on the common bus | каждый кэш следит за тем, что делают другие на общей шине | každá cache sleduje, čo robia ostatné na spoločnej zbernici
a7:directory | каталог | adresár | a central list of who has which copy | общий список, у кого какая копия | centrálny zoznam, kto má ktorú kópiu
invalidated | сделан недействительным | zneplatnený | marked as "do not use, it is old" | помечен «не использовать, устарел» | označený „nepoužívať, je staré“
speedup | ускорение | zrýchlenie | how many times faster than before | во сколько раз быстрее, чем раньше | koľkokrát rýchlejšie než predtým
race condition | состояние гонки | súbeh | the result depends on who happens to be first | результат зависит от того, кто случайно успел первым | výsledok závisí od toho, kto bol náhodou prvý
critical section | критическая секция | kritická sekcia | a piece of code where only one may be at a time | участок кода, где одновременно может быть только один | časť kódu, v ktorej smie byť naraz iba jeden
a7,d6:lock/locks/mutex | блокировка (замок) | zámok | like a key to a room: who has it works, the others wait | как ключ от комнаты: у кого он есть, тот работает, остальные ждут | ako kľúč od miestnosti: kto ho má, pracuje, ostatní čakajú
semaphore | семафор | semafor | a counter that lets in only a certain number at a time | счётчик, который пускает только определённое число сразу | počítadlo, ktoré naraz pustí iba určitý počet
a7:atomic | атомарный | atomický | cannot be interrupted in the middle | нельзя прервать на середине | nedá sa prerušiť uprostred
cache line | строка кэша | riadok cache | the smallest piece that a cache stores, usually 64 bytes | наименьший кусок, который хранит кэш, обычно 64 байта | najmenší kus, ktorý cache ukladá, zvyčajne 64 bajtov
partial failures | частичные отказы | čiastočné výpadky | one computer fails while the others run on | один компьютер сломался, а остальные работают | jeden počítač zlyhá a ostatné bežia ďalej
scaling/horizontal scaling | масштабирование | škálovanie | adding power when there is more work; horizontal means more computers | наращивание мощности, когда работы больше; горизонтальное — больше компьютеров | pridávanie výkonu, keď je viac práce; horizontálne znamená viac počítačov
header | заголовок | hlavička | service information in front of the data, like an address on an envelope | служебные сведения перед данными, как адрес на конверте | služobné údaje pred dátami, ako adresa na obálke
packet | пакет | paket | a small piece of data that travels through the network on its own | маленький кусок данных, который сам путешествует по сети | malý kus údajov, ktorý cestuje sieťou samostatne
a8:segment | сегмент | segment | a piece of data prepared by TCP | кусок данных, подготовленный TCP | kus údajov pripravený protokolom TCP
a8:frame | кадр | rámec | a packet wrapped for one cable or Wi-Fi section | пакет, «упакованный» для одного участка кабеля или Wi-Fi | paket zabalený pre jeden úsek kábla alebo Wi-Fi
a8:prefix | префикс | prefix | how many first bits of the address belong to the network | сколько первых битов адреса относятся к сети | koľko prvých bitov adresy patrí sieti
a8:mask | маска подсети | maska podsiete | ones over the network part, zeros over the computer part | единицы на месте сети, нули на месте компьютера | jednotky na mieste siete, nuly na mieste počítača
a8:hosts/host | узел (хост) | uzol (host) | a computer or phone in the network | компьютер или телефон в сети | počítač alebo telefón v sieti
broadcast | широковещательный адрес | broadcast (všesmerová adresa) | a message for everybody in the network | сообщение сразу всем в сети | správa pre všetkých v sieti
gateway | шлюз | brána | the router through which we leave the local network | маршрутизатор, через который выходят из локальной сети | smerovač, cez ktorý sa opúšťa lokálna sieť
a8:port | порт | port | a number that says which program the data is for | номер, показывающий, какой программе предназначены данные | číslo, ktoré hovorí, ktorému programu sú údaje určené
router | маршрутизатор (роутер) | smerovač (router) | connects networks and chooses the way for packets | соединяет сети и выбирает путь для пакетов | spája siete a vyberá cestu pre pakety
a8:switch | коммутатор (свитч) | prepínač (switch) | connects computers inside one network | соединяет компьютеры внутри одной сети | spája počítače v jednej sieti
bandwidth | пропускная способность канала | šírka pásma | how many bits per second fit through the line | сколько битов в секунду проходит по линии | koľko bitov za sekundu prejde linkou
propagation | распространение сигнала | šírenie signálu | the time the signal needs to travel the distance | время, за которое сигнал проходит расстояние | čas, za ktorý signál prejde vzdialenosť
congestion | перегрузка сети | zahltenie | a traffic jam in the network | «пробка» в сети | dopravná zápcha v sieti
algorithm | алгоритм | algoritmus | an exact recipe, step by step | точный рецепт по шагам | presný recept krok za krokom
upper bound/lower bound/tight bound | верхняя / нижняя / точная граница | horný / dolný / tesný odhad | not more than / not less than / exactly this rate of growth | растёт не быстрее / не медленнее / именно так | rastie najviac / najmenej / presne takto
worst case | худший случай | najhorší prípad | the most unpleasant input, with the most work | самый неудачный вход, где работы больше всего | najnepríjemnejší vstup s najväčším množstvom práce
nested loops/nested loop | вложенные циклы | vnorené cykly | a loop inside another loop | цикл внутри другого цикла | cyklus vnútri iného cyklu
halving | деление пополам | delenie na polovicu | half of the data is thrown away in each step | на каждом шаге отбрасывается половина данных | v každom kroku sa zahodí polovica údajov
master theorem | основная теорема (master theorem) | master theorem | a ready formula for algorithms that split the problem into parts | готовая формула для алгоритмов, разбивающих задачу на части | hotový vzorec pre algoritmy, ktoré delia úlohu na časti
d1:stable | устойчивая сортировка | stabilné triedenie | equal items stay in their original order | равные элементы остаются в исходном порядке | rovnaké prvky ostanú v pôvodnom poradí
dynamic array | динамический массив | dynamické pole | an array that grows by itself, like a Python list | массив, который сам растёт, как list в Python | pole, ktoré samo rastie, ako list v Pythone
greedy | жадный алгоритм | pažravý algoritmus | takes what looks best now and never returns | берёт то, что лучше прямо сейчас, и не возвращается | vezme to, čo je teraz najlepšie, a nevracia sa
subproblem/subproblems | подзадача | podproblém | a smaller version of the same problem | уменьшенная версия той же задачи | menšia verzia toho istého problému
polynomial time | полиномиальное время | polynomiálny čas | grows like n, n² or n³, so it is still usable | растёт как n, n² или n³, то есть ещё приемлемо | rastie ako n, n² alebo n³, teda je ešte použiteľný
knapsack | задача о рюкзаке | problém batoha | choose the most valuable things that still fit | выбрать самое ценное из того, что помещается | vybrať najcennejšie veci, ktoré sa ešte zmestia
implementation/implementations | реализация | implementácia | how it is really written inside | как это на самом деле написано внутри | ako je to naozaj napísané vnútri
linked list | связный список | spájaný zoznam | each element knows where the next one is | каждый элемент знает, где следующий | každý prvok vie, kde je ďalší
queue | очередь | front | like in a shop: who came first is served first | как в магазине: кто пришёл первым, того обслужат первым | ako v obchode: kto prišiel prvý, toho obslúžia prvého
priority queue | очередь с приоритетом | prioritný front | the most important is served first, like in an emergency room | первым берут самое важное, как в приёмном покое | najprv sa berie najdôležitejší, ako na pohotovosti
d2:signature | сигнатура | signatúra | names of the operations and the types they take and return | названия операций и типы, которые они принимают и возвращают | názvy operácií a typy, ktoré berú a vracajú
axioms/axiom | аксиома | axióma | a rule that always holds and defines the behaviour | правило, которое всегда выполняется и задаёт поведение | pravidlo, ktoré vždy platí a určuje správanie
d2:sorts | сорта (типы) | sorty (typy) | in a specification, simply the names of the types | в спецификации это просто названия типов | v špecifikácii jednoducho názvy typov
circular array | кольцевой массив | kruhové pole | after the last cell comes the first one again | после последней ячейки снова идёт первая | po poslednej bunke nasleduje opäť prvá
subtree | поддерево | podstrom | a node with everything below it | узел вместе со всем, что под ним | uzol so všetkým, čo je pod ním
leaf | лист | list | a node with nothing below it | узел, под которым ничего нет | uzol, pod ktorým nič nie je
traversal | обход | prechod | visiting every node once in some order | посещение каждого узла по одному разу в каком-то порядке | navštívenie každého uzla raz v určitom poradí
rotation/rotations | поворот | rotácia | rearranging three nodes so that the tree becomes lower | перестановка узлов, чтобы дерево стало ниже | preusporiadanie uzlov, aby bol strom nižší
d2,d3:heap | куча | halda | a tree in which the smallest (or largest) is always at the top | дерево, где наименьший (или наибольший) всегда наверху | strom, v ktorom je najmenší (alebo najväčší) vždy hore
hash function | хеш-функция | hašovacia funkcia | turns a name or number into a cell number | превращает имя или число в номер ячейки | zmení meno alebo číslo na číslo bunky
load factor | коэффициент заполнения | faktor naplnenia | how full the table is | насколько заполнена таблица | ako veľmi je tabuľka plná
chaining | цепочки | zreťazenie | everything with the same index is kept in one list | всё с одинаковым индексом хранится в одном списке | všetko s rovnakým indexom je v jednom zozname
open addressing/probing | открытая адресация | otvorené adresovanie | the place is taken, so try another cell | место занято — пробуем другую ячейку | miesto je obsadené, skúsime inú bunku
adjacency | смежность | susednosť | who is connected with whom | кто с кем соединён | kto je s kým spojený
sparse | разреженный | riedky | with few connections | с малым числом связей | s malým počtom spojení
topological order | топологический порядок | topologické usporiadanie | order in which everything comes after what it needs | порядок, где каждое идёт после того, что ему нужно | poradie, v ktorom všetko nasleduje po tom, čo potrebuje
spanning tree | остовное дерево | kostra grafu | connects all points without circles; minimum means the cheapest | соединяет все точки без циклов; минимальное — самое дешёвое | spája všetky body bez kružníc; minimálna je najlacnejšia
weights/weight | вес | váha | the length or price of an edge | длина или цена ребра | dĺžka alebo cena hrany
entity | сущность | entita | a thing we keep records about: a student, a book | то, о чём храним записи: студент, книга | vec, o ktorej vedieme záznamy: študent, kniha
cardinality | кардинальность | kardinalita | how many with how many: one teacher — many courses | сколько к скольким: один преподаватель — много курсов | koľko ku koľkým: jeden učiteľ — veľa kurzov
foreign key | внешний ключ | cudzí kľúč | a column that points to a row of another table | столбец, который указывает на строку другой таблицы | stĺpec, ktorý ukazuje na riadok inej tabuľky
primary key | первичный ключ | primárny kľúč | the column by which a row is recognised without doubt | столбец, по которому строка узнаётся однозначно | stĺpec, podľa ktorého sa riadok jednoznačne rozozná
functional dependency | функциональная зависимость | funkčná závislosť | if you know X, you know Y: the ID number gives the name | зная X, знаем Y: по номеру зачётки узнаём имя | ak poznám X, poznám Y: podľa čísla študenta viem meno
d4:partial | частичная зависимость | čiastočná závislosť | depends on only one part of a compound key | зависит только от части составного ключа | závisí iba od časti zloženého kľúča
transitive/transitivity | транзитивная зависимость | tranzitívna závislosť | depends on the key only through something else: order → customer → city | зависит от ключа через что-то другое: заказ → клиент → город | závisí od kľúča cez niečo iné: objednávka → zákazník → mesto
d4:anomalies/anomaly | аномалия | anomália | trouble caused by storing the same thing several times | неприятность из-за того, что одно и то же хранится несколько раз | problém spôsobený tým, že to isté je uložené viackrát
determinant | детерминант | determinant | the left side of a dependency, that which determines | левая часть зависимости — то, что определяет | ľavá strana závislosti, to, čo určuje
decomposition | декомпозиция | dekompozícia | dividing one table into several smaller ones | деление одной таблицы на несколько меньших | rozdelenie jednej tabuľky na viac menších
lossless | без потерь | bezstratový | nothing disappears and nothing false appears | ничего не пропадает и ничего лишнего не появляется | nič sa nestratí a nič nepravdivé nepribudne
aggregate | агрегатная функция | agregačná funkcia | makes one number from many rows: COUNT, SUM, AVG | делает из многих строк одно число: COUNT, SUM, AVG | z mnohých riadkov urobí jedno číslo: COUNT, SUM, AVG
subquery | подзапрос | poddopyt | a query inside another query | запрос внутри другого запроса | dopyt vnútri iného dopytu
correlated | коррелированный | korelovaný | the inner query looks at the current outer row | внутренний запрос смотрит на текущую внешнюю строку | vnútorný dopyt sa pozerá na aktuálny vonkajší riadok
duplicates/duplicate | дубликаты | duplicity | the same rows repeated | повторяющиеся одинаковые строки | opakujúce sa rovnaké riadky
d5:index | индекс | index | like the index of a book: finds a row without reading everything | как указатель в книге: находит строку, не читая всё | ako register v knihe: nájde riadok bez čítania všetkého
d5:view/stored query | представление (view) | pohľad (view) | a saved query that looks like a table | сохранённый запрос, который выглядит как таблица | uložený dopyt, ktorý vyzerá ako tabuľka
transaction | транзакция | transakcia | several changes that happen all together or not at all | несколько изменений, которые происходят все вместе или никак | viac zmien, ktoré prebehnú všetky, alebo žiadna
commit | фиксация (COMMIT) | potvrdenie (COMMIT) | "done, save it for good" | «готово, сохранить насовсем» | „hotovo, ulož natrvalo“
rollback/rollbacks | откат (ROLLBACK) | návrat (ROLLBACK) | "forget it, return everything as it was" | «отменить, вернуть всё как было» | „zabudni na to, vráť všetko späť“
d6:undo log/log/write-ahead log | журнал | žurnál (log) | a diary of changes, used after a crash | дневник изменений, пригодится после сбоя | denník zmien, použije sa po havárii
serialisability/conflict-serialisable | сериализуемость | serializovateľnosť | the result is as if the transactions ran one after another | результат такой, будто транзакции шли по очереди | výsledok je taký, akoby transakcie bežali jedna po druhej
deadlock | взаимная блокировка | uviaznutie (deadlock) | two wait for each other and neither can move | двое ждут друг друга, и никто не может двигаться | dvaja čakajú na seba a nikto sa nepohne
precedence graph | граф предшествования | precedenčný graf | arrows showing which transaction must come first | стрелки, показывающие, какая транзакция должна быть раньше | šípky, ktoré ukazujú, ktorá transakcia musí byť skôr
timeout | тайм-аут | časový limit | after a set time stop waiting | через заданное время перестать ждать | po určenom čase prestať čakať
coordinator | координатор | koordinátor | the server that leads the agreement | сервер, который ведёт договорённость | server, ktorý vedie dohodu
schema | схема данных | schéma | the agreed structure: which columns exist and of which type | договорённая структура: какие столбцы и какого типа | dohodnutá štruktúra: aké stĺpce a akého typu
availability | доступность | dostupnosť | every request gets an answer | на каждый запрос приходит ответ | každá požiadavka dostane odpoveď
partition | разделение сети | rozdelenie siete | the connection between servers breaks and they do not hear each other | связь между серверами оборвалась, и они не слышат друг друга | spojenie medzi servermi sa preruší a nepočujú sa
eventual consistency | согласованность со временем | konzistentnosť časom | copies may differ for a while but become equal later | копии могут какое-то время отличаться, но потом сравняются | kópie sa môžu chvíľu líšiť, no neskôr sa zjednotia
replication | репликация | replikácia | keeping copies on several servers | хранение копий на нескольких серверах | uchovávanie kópií na viacerých serveroch
sharding | шардирование | sharding | dividing data among servers: A–H here, I–P there | деление данных между серверами: A–H здесь, I–P там | rozdelenie údajov medzi servery: A–H tu, I–P tam
quorum | кворум | kvórum | the number of servers that must agree | сколько серверов должны согласиться | počet serverov, ktoré musia súhlasiť
s1,s3,s5:class | класс | trieda | a plan according to which objects are made | чертёж, по которому делают объекты | plán, podľa ktorého sa vytvárajú objekty
s1,s2,s3,s5:object/objects | объект | objekt | a concrete thing with data and abilities | конкретная вещь с данными и умениями | konkrétna vec s údajmi a schopnosťami
instance | экземпляр | inštancia | one particular object made from a class | один конкретный объект, созданный из класса | jeden konkrétny objekt vytvorený z triedy
s1,s5:method/methods | метод | metóda | a function that belongs to an object | функция, принадлежащая объекту | funkcia, ktorá patrí objektu
subclass | подкласс | podtrieda | a class that takes over everything from its parent and adds its own | класс, который берёт всё у родителя и добавляет своё | trieda, ktorá prevezme všetko od rodiča a pridá vlastné
s1:signature | сигнатура | signatúra | the name of a method and the types of its parameters | имя метода и типы его параметров | názov metódy a typy jej parametrov
compile time/compiler | время компиляции, компилятор | čas prekladu, prekladač | when the program is being translated, before it starts | когда программу переводят в машинный вид, до запуска | keď sa program prekladá, ešte pred spustením
s1,s2:run time/while running | время выполнения | čas behu | while the program is working | пока программа работает | kým program pracuje
s1:static | статический | statický | belongs to the class, not to a particular object | принадлежит классу, а не конкретному объекту | patrí triede, nie konkrétnemu objektu
s1,s3,s5:interface | интерфейс | rozhranie | a list of what something can do, without saying how | список того, что что-то умеет, без объяснения как | zoznam toho, čo niečo vie, bez vysvetlenia ako
composition | композиция | kompozícia | a whole made of parts: a car has an engine | целое из частей: у машины есть двигатель | celok zložený z častí: auto má motor
parameter/parameters | параметр | parameter | a value handed to a function | значение, которое передают функции | hodnota odovzdaná funkcii
pointer | указатель | ukazovateľ | a variable that holds the address of another variable | переменная, хранящая адрес другой переменной | premenná, ktorá obsahuje adresu inej premennej
s2:reference | ссылка | odkaz (referencia) | a way to reach the original, not a copy | доступ к оригиналу, а не к копии | prístup k originálu, nie kópia
recursion | рекурсия | rekurzia | a function calls itself with a smaller task | функция вызывает саму себя с задачей поменьше | funkcia volá samu seba s menšou úlohou
base case | базовый случай | základný prípad | the simplest case, where recursion stops | самый простой случай, на котором рекурсия останавливается | najjednoduchší prípad, pri ktorom rekurzia skončí
s2:frame | кадр стека | rámec zásobníka | a note about one call: its variables and where to return | записка об одном вызове: его переменные и куда вернуться | záznam o jednom volaní: jeho premenné a kam sa vrátiť
stack overflow | переполнение стека | pretečenie zásobníka | too many calls inside each other, no room left | слишком много вложенных вызовов, место кончилось | príliš veľa vnorených volaní, minulo sa miesto
memoisation | мемоизация | memoizácia | write down a result so that it is not computed again | записать результат, чтобы не считать его снова | zapísať výsledok, aby sa nepočítal znova
garbage collector | сборщик мусора | garbage collector | automatically frees memory that nobody uses | автоматически освобождает память, которой никто не пользуется | automaticky uvoľňuje pamäť, ktorú nikto nepoužíva
s2:heap | куча | halda | the memory area for objects created while the program runs | область памяти для объектов, созданных во время работы | oblasť pamäte pre objekty vytvorené počas behu
module/modules | модуль | modul | a separate part of a program with one job | отдельная часть программы со своей задачей | samostatná časť programu s jednou úlohou
global variables/global state | глобальные переменные | globálne premenné | variables that every part of the program can change | переменные, которые может менять любая часть программы | premenné, ktoré môže meniť každá časť programu
multiplicity | кратность | násobnosť | how many objects may be on each side of a line | сколько объектов может быть на каждом конце линии | koľko objektov môže byť na každom konci čiary
lifeline | линия жизни | čiara života | the vertical line of one participant in the diagram | вертикальная линия одного участника на диаграмме | zvislá čiara jedného účastníka diagramu
activation | активация | aktivácia | the time when an object is doing something | время, когда объект что-то делает | čas, keď objekt niečo vykonáva
fork | разветвление (fork) | rozvetvenie (fork) | from here several things happen at once | отсюда несколько дел идут одновременно | odtiaľto prebieha viac vecí naraz
swimlanes | дорожки | plavecké dráhy | strips of the diagram: who does what | полосы диаграммы: кто что делает | pásy diagramu: kto čo robí
aggregation | агрегация | agregácia | a loose whole: the players exist without the team | свободное целое: игроки существуют и без команды | voľný celok: hráči existujú aj bez tímu
component | компонент | komponent | a replaceable part of the software | заменяемая часть программы | vymeniteľná časť softvéru
use case | вариант использования (use case) | prípad použitia (use case) | a story of how somebody reaches a goal with the system | история о том, как кто-то достигает цели с помощью системы | príbeh, ako niekto pomocou systému dosiahne cieľ
actor/actors | актор | aktor | who or what uses the system from outside | кто или что пользуется системой снаружи | kto alebo čo používa systém zvonka
requirements/requirement | требования | požiadavky | what the customer wants the system to do | что заказчик хочет от системы | čo zákazník od systému chce
precondition | предусловие | predpoklad (vstupná podmienka) | what must be true before we start | что должно быть верно до начала | čo musí platiť pred začiatkom
postcondition | постусловие | výsledný stav | what is true after success | что верно после успешного конца | čo platí po úspešnom skončení
s3,s4:generalisation | обобщение | generalizácia (zovšeobecnenie) | the general one and its special kind: user — administrator | общее и его частный вид: пользователь — администратор | všeobecný a jeho špeciálny druh: používateľ — administrátor
acceptance criteria | критерии приёмки | akceptačné kritériá | how we recognise that the work is really done | как понять, что работа действительно сделана | podľa čoho spoznáme, že práca je naozaj hotová
design pattern/patterns | шаблон проектирования | návrhový vzor | a proven trick for a problem that appears often | проверенный приём для часто встречающейся проблемы | overený postup na často sa opakujúci problém
threads/thread | поток | vlákno | one of several activities running inside a program at once | одно из нескольких дел, идущих в программе одновременно | jedna z viacerých činností bežiacich v programe naraz
lazily/lazy | отложенно («лениво») | oneskorene („lenivo“) | only at the moment when it is really needed | только в тот момент, когда действительно понадобится | až vo chvíli, keď je to naozaj potrebné
memory leak | утечка памяти | únik pamäte | memory that is no longer needed but is never freed | память, которая уже не нужна, но не освобождается | pamäť, ktorá už netreba, ale neuvoľní sa
s5:client | клиент | klient | the code that uses our class | код, который пользуется нашим классом | kód, ktorý používa našu triedu
waterfall | водопад (каскадная модель) | vodopád | phases one after another, without returning | этапы друг за другом, без возврата | fázy jedna za druhou, bez návratu
sprint/sprints | спринт | šprint | a short period (1–4 weeks) after which something finished is shown | короткий период (1–4 недели), в конце которого показывают готовое | krátke obdobie (1–4 týždne), po ktorom sa ukáže niečo hotové
backlog | бэклог | backlog | an ordered list of what remains to be done | упорядоченный список того, что осталось сделать | usporiadaný zoznam toho, čo treba urobiť
increment | инкремент | inkrement | a finished usable piece of the product | готовый рабочий кусочек продукта | hotový použiteľný kúsok produktu
elicitation | сбор требований | zber požiadaviek | finding out from people what they need | выяснение у людей, что им нужно | zisťovanie od ľudí, čo potrebujú
s6:unit/unit tests | модульный тест | jednotkový test | a test of one small part, usually one function | проверка одной маленькой части, обычно функции | test jednej malej časti, zvyčajne funkcie
s6:acceptance | приёмочное тестирование | akceptačné testovanie | the customer checks whether it is what they wanted | заказчик проверяет, то ли это, что он хотел | zákazník overí, či je to, čo chcel
equivalence classes | классы эквивалентности | triedy ekvivalencie | groups of inputs that behave the same, so one from each is enough | группы входов с одинаковым поведением: хватит одного из каждой | skupiny vstupov, ktoré sa správajú rovnako; z každej stačí jeden
boundary values | граничные значения | hraničné hodnoty | values at the edge, where errors like to hide | значения на краю, где любят прятаться ошибки | hodnoty na okraji, kde sa rady skrývajú chyby
coverage | покрытие | pokrytie | what share of the code the tests have run | какая доля кода выполнена тестами | aký podiel kódu testy vykonali
cyclomatic complexity | цикломатическая сложность | cyklomatická zložitosť | the number of independent paths through the code | число независимых путей по коду | počet nezávislých ciest kódom
slack | резерв времени | časová rezerva | how long a task may be late without harming the project | на сколько задача может опоздать, не навредив проекту | o koľko sa úloha môže oneskoriť bez vplyvu na projekt
refactoring | рефакторинг | refaktorovanie | tidying up the code without changing what it does | наведение порядка в коде без изменения его работы | upratanie kódu bez zmeny toho, čo robí
prototyping | прототипирование | prototypovanie | a quick trial version to see if the idea is right | быстрая пробная версия, чтобы проверить идею | rýchla skúšobná verzia na overenie nápadu
a1,a3:architecture | архитектура | architektúra | the agreed plan of a computer: what it can do and how it is commanded | договорённый план компьютера: что он умеет и как им командовать | dohodnutý plán počítača: čo vie a ako sa mu prikazuje
microarchitecture | микроархитектура | mikroarchitektúra | how the plan is really built inside one particular processor | как этот план на деле построен внутри конкретного процессора | ako je plán naozaj postavený vnútri konkrétneho procesora
supercomputer | суперкомпьютер | superpočítač | a hall full of computers for enormous calculations: weather, physics | целый зал компьютеров для огромных расчётов: погода, физика | sála plná počítačov na obrovské výpočty: počasie, fyzika
infinite binary expansion | бесконечная двоичная дробь | nekonečný binárny rozvoj | the digits never end, like 1/3 = 0.333… | цифры никогда не кончаются, как у 1/3 = 0.333… | číslice sa nikdy neskončia, ako pri 1/3 = 0.333…
sign-magnitude | прямой код | priamy kód | sign in one bit, ordinary number in the rest | знак в одном бите, в остальных обычное число | znamienko v jednom bite, vo zvyšku bežné číslo
one's complement | обратный код | jednotkový doplnok | the negative number is made only by inverting the bits | отрицательное число получают только инверсией битов | záporné číslo vznikne iba invertovaním bitov
prediction/predictor | предсказание | predikcia | the processor guesses in advance so that it does not have to wait | процессор угадывает заранее, чтобы не ждать | procesor vopred háda, aby nemusel čakať
compulsory | обязательный (первый) промах | povinný výpadok | unavoidable: the block is being used for the very first time | неизбежен: блок используется самый первый раз | nevyhnutný: blok sa používa úplne prvýkrát
arbitration/arbiter | арбитраж | arbitráž | deciding who goes first when several want the same thing | решение, кто первый, если одно и то же нужно нескольким | rozhodnutie, kto pôjde prvý, keď to isté chcú viacerí
handshake | рукопожатие | handshake (podanie rúk) | short confirmation of both sides before or during a transfer | короткое подтверждение обеих сторон до или во время передачи | krátke potvrdenie oboch strán pred prenosom alebo počas neho
point-to-point | точка–точка | bod–bod | a line only for two participants, not shared with others | линия только для двух участников, без других | linka iba pre dvoch účastníkov, nezdieľaná
compare-and-swap | сравнить и заменить | porovnaj a vymeň | write the new value only if nobody has changed the old one meanwhile | записать новое, только если старое за это время никто не изменил | zapíš nové iba vtedy, ak staré medzitým nikto nezmenil
cache coherence protocol/coherence protocol | протокол когерентности | protokol koherencie | rules by which the caches tell each other about changes | правила, по которым кэши сообщают друг другу об изменениях | pravidlá, podľa ktorých si cache oznamujú zmeny
a8:encapsulation | инкапсуляция | zapuzdrenie | like putting an envelope into a bigger envelope at every layer | как класть конверт в конверт побольше на каждом уровне | ako vkladať obálku do väčšej obálky na každej vrstve
checksum | контрольная сумма | kontrolný súčet | a number calculated from the data; if it does not match, the data is damaged | число, вычисленное по данным; не совпало — данные повреждены | číslo vypočítané z údajov; ak nesedí, údaje sú poškodené
a8:route/routing table | маршрут, таблица маршрутов | cesta, smerovacia tabuľka | directions: "for this network go that way" | указатели: «в эту сеть — туда» | smerovníky: „do tejto siete tadiaľto“
a8:window | окно | okno | how much may be sent without waiting for a confirmation | сколько можно отправить, не дожидаясь подтверждения | koľko možno poslať bez čakania na potvrdenie
notation | обозначение | notácia (zápis) | an agreed way of writing something | договорённый способ записи | dohodnutý spôsob zápisu
d1:complexity | сложность | zložitosť | how the amount of work grows when there is more data | как растёт объём работы, когда данных больше | ako rastie množstvo práce, keď je údajov viac
amortised | амортизированный | amortizovaný | averaged over many operations, so one expensive one does not matter | усреднённый по многим операциям: одна дорогая не страшна | spriemerovaný na veľa operácií, takže jedna drahá neprekáža
abstract data type | абстрактный тип данных | abstraktný údajový typ | like a TV remote: you know the buttons, not the wires inside | как пульт от телевизора: знаешь кнопки, а не провода внутри | ako diaľkový ovládač: poznáš tlačidlá, nie drôty vnútri
d2:constructors/constructor | конструктор | konštruktor | an operation that creates a value | операция, создающая значение | operácia, ktorá vytvára hodnotu
inorder/preorder/postorder | inorder, preorder, postorder | inorder, preorder, postorder | when the root is visited: between, before or after its subtrees | когда посещают корень: между, до или после поддеревьев | kedy sa navštívi koreň: medzi podstromami, pred nimi alebo po nich
balanced | сбалансированный | vyvážený | left and right are about equally high, so searching is fast | слева и справа примерно одинаковая высота, поэтому поиск быстрый | vľavo a vpravo približne rovnaká výška, preto je hľadanie rýchle
collision | коллизия | kolízia | two keys want the same cell | два ключа хотят одну и ту же ячейку | dva kľúče chcú tú istú bunku
matrix | матрица | matica | a table of numbers in rows and columns | таблица чисел в строках и столбцах | tabuľka čísel v riadkoch a stĺpcoch
d4:attribute/attributes | атрибут | atribút | one property, a column of the table: name, date | одно свойство, столбец таблицы: имя, дата | jedna vlastnosť, stĺpec tabuľky: meno, dátum
superkey | суперключ | superkľúč | any set of columns that recognises a row, even with unnecessary ones | любой набор столбцов, узнающий строку, даже с лишними | ľubovoľná množina stĺpcov, ktorá rozozná riadok, aj s nadbytočnými
candidate key | потенциальный ключ | kandidátsky kľúč | a superkey from which nothing can be left out | суперключ, из которого ничего нельзя убрать | superkľúč, z ktorého sa nedá nič vynechať
closure | замыкание | uzáver | everything we can find out if we know these columns | всё, что можно узнать, зная эти столбцы | všetko, čo zistíme, ak poznáme tieto stĺpce
isolation | изолированность | izolovanosť | everybody works as if they were alone | каждый работает так, будто он один | každý pracuje, akoby bol sám
cascading | каскадный | kaskádový | one cancellation causes others, like dominoes | одна отмена вызывает другие, как домино | jedno zrušenie spôsobí ďalšie, ako domino
checkpoint | контрольная точка | kontrolný bod | a place from which recovery can begin, like a saved game | место, с которого можно начать восстановление, как сохранение в игре | miesto, od ktorého sa dá začať obnova, ako uložená hra
theorem | теорема | veta (teoréma) | a statement that has been proved | доказанное утверждение | dokázané tvrdenie
s1:encapsulation | инкапсуляция | zapuzdrenie | the inside is closed, only buttons are outside — like a coffee machine | внутренности закрыты, снаружи только кнопки — как у кофемашины | vnútro je zavreté, vonku sú iba tlačidlá — ako kávovar
inheritance | наследование | dedičnosť | a new class gets everything from an old one, like a child from parents | новый класс получает всё от старого, как ребёнок от родителей | nová trieda dostane všetko od starej, ako dieťa od rodičov
polymorphism | полиморфизм | polymorfizmus | one order, everybody carries it out in their own way: "speak!" — woof, meow | одна команда, каждый выполняет по-своему: «голос!» — гав, мяу | jeden príkaz, každý ho vykoná po svojom: „ozvi sa!“ — hav, mňau
abstraction | абстракция | abstrakcia | show only what matters and hide the details | показать только важное и скрыть детали | ukázať iba podstatné a skryť detaily
dynamic binding | динамическое связывание | dynamická väzba | which method runs is decided only when the program is working | какой метод сработает, решается только во время работы программы | o tom, ktorá metóda sa spustí, sa rozhodne až počas behu
abstract class | абстрактный класс | abstraktná trieda | an unfinished plan: objects are made only from its subclasses | незаконченный чертёж: объекты делают только из его подклассов | nedokončený plán: objekty sa tvoria iba z jeho podtried
tail recursion/\(tail\) | хвостовая рекурсия | koncová rekurzia | the call of itself is the very last thing the function does | вызов самой себя — самое последнее действие функции | volanie samej seba je úplne posledná činnosť funkcie
s3:visibility | видимость | viditeľnosť | who is allowed to use this part of the class | кому разрешено пользоваться этой частью класса | kto smie používať túto časť triedy
s3:association | ассоциация | asociácia | an ordinary connection: objects know about each other | обычная связь: объекты знают друг о друге | bežné spojenie: objekty o sebe vedia
state machine | конечный автомат, состояния | stavový automat | something that is always in exactly one state: a traffic light | то, что всегда находится ровно в одном состоянии: светофор | niečo, čo je vždy práve v jednom stave: semafor
s4:scenario | сценарий | scenár | one concrete course of events, step by step | один конкретный ход событий по шагам | jeden konkrétny priebeh udalostí krok za krokom
s5:subject | субъект (издатель) | subjekt | the one being watched, who announces changes | тот, за кем наблюдают и кто сообщает об изменениях | ten, koho sledujú a kto oznamuje zmeny
adapter | адаптер | adaptér | like a travel plug: makes two unsuitable parts fit | как переходник для розетки: соединяет неподходящие части | ako cestovný adaptér: spojí diely, ktoré k sebe nesedia
decorator | декоратор | dekorátor | wraps an object and adds something, like gift paper with a ribbon | оборачивает объект и добавляет что-то, как подарочная упаковка | obalí objekt a niečo pridá, ako darčekový papier so stuhou
proxy | заместитель (прокси) | zástupca (proxy) | a stand-in that decides whether and when to let you to the original | заместитель, решающий, пускать ли к оригиналу и когда | zástupca, ktorý rozhoduje, či a kedy vás pustí k originálu
validation | валидация | validácia | checking that we are making what the customer really needs | проверка, что делаем то, что действительно нужно заказчику | overenie, že robíme to, čo zákazník naozaj potrebuje
verification | верификация | verifikácia | checking that the work matches the specification | проверка, что работа соответствует спецификации | overenie, že práca zodpovedá špecifikácii
critical path | критический путь | kritická cesta | the chain of tasks that decides when the project ends | цепочка задач, от которой зависит конец проекта | reťaz úloh, ktorá určuje koniec projektu
s6:risk exposure/risk | риск | riziko | something bad that may or may not happen | неприятность, которая может случиться, а может и нет | niečo zlé, čo sa môže, ale nemusí stať
version control | контроль версий | správa verzií | a history of all changes with the possibility of going back: Git | история всех изменений с возможностью вернуться: Git | história všetkých zmien s možnosťou návratu: Git
`.trim().split('\n').map(line => {
  let [en, ru, sk, ...def] = line.split(' | '), only;
  const m = en.match(/^([a-z]\d(?:,[a-z]\d)*):/);
  if (m) { only = m[1].split(','); en = en.slice(m[0].length); }
  const forms = en.split('/');
  return {only, name: L(forms[0], ru, sk), def: L(...def), re: new RegExp(`(?<![\\w-])(?:${forms.join('|')})(?:s|es)?(?![\\w-])`, 'i')};
});

// For every section (index of its heading) the words and abbreviations a topic has not used before.
const newWords = id => TOPICS[id].news ??= (() => {
  const out = {}, seen = new Set(), abbr = abbrOf(id), words = WORDS.filter(w => !w.only || w.only.includes(id));
  let head = -1;
  TOPICS[id].theory.forEach((x, i) => {
    if (x.k === 'h') head = i;
    if ('rwd'.includes(x.k)) return;
    const s = (typeof x.v === 'string' ? x.v : x.v.en).replace(/<[^>]+>/g, ''), parts = new Set(s.match(/[\p{L}\d²]+/gu)?.flatMap(w => [w, w.replace(/s$/, '')]));
    for (const w of words) if (!seen.has(w) && w.re.test(s)) { seen.add(w); (out[head] ??= []).push({name: w.name, def: w.def}); }
    for (const a of abbr) if (!seen.has(a) && a.names.some(n => parts.has(n))) { seen.add(a); (out[head] ??= []).push({name: L(a.names[0], a.names[1] ? `${a.names[0]} (${a.names[1]})` : a.names[0], a.names[0]), full: a.full, def: a.def}); }
  });
  return out;
})();
