// Argun Games — EN / TR. Default English; choice saved in localStorage ("ag-lang").
// Turkish is applied by translating text nodes (exact phrases + patterns), so games stay in plain English source.
(() => {
  let lang = 'en';
  try { lang = localStorage.getItem('ag-lang') || 'en' } catch (e) {}
  if (lang !== 'tr') lang = 'en';
  document.documentElement.lang = lang;

  const RAW = `Score|Skor
Best|En iyi
Lives|Can
Time|Süre
Level|Seviye
Moves|Hamle
Mines|Mayın
Found|Bulunan
Words|Kelime
WPM|K/DK
Taps|Dokunuş
Round|Tur
Streak|Seri
Left|Kalan
Stock|Deste
Waste|Atık
Chips|Çip
Bet|Bahis
Credits|Kredi
You|Sen
Draw|Berabere
Draw.|Berabere.
Last|Son
Avg|Ort.
Hits|İsabet
Shots|Atış
Hole|Delik
Strokes|Vuruş
Gates|Kapı
Turn|Tur
Total|Toplam
Guess|Tahmin
Disks|Disk
Board|Tahta
Placed|Yerleşen
Visited|Gezilen
Filled|Dolan
Crossings|Kesişim
Mistakes|Hata
Next|Sıradaki
Lines|Satır
Pegs|Çivi
Your ships|Gemilerin
CPU ships|CPU gemileri
Wins|Galibiyet
Digits|Basamak
Dealer|Krupiye
Play|Oyna
Play again|Tekrar oyna
Again|Tekrar
Try again|Tekrar dene
or press any key|ya da bir tuşa bas
More games|Diğer oyunlar
Privacy|Gizlilik
Terms|Koşullar
Argun Games|Argun Games
New game|Yeni oyun
New grid|Yeni ızgara
New puzzle|Yeni bulmaca
New record!|Yeni rekor!
Next level|Sonraki seviye
Next maze|Sonraki labirent
Next puzzle|Sonraki bulmaca
Next round|Sonraki tur
Restart|Baştan başla
Restart level|Seviyeyi yeniden başlat
Start over|Baştan başla
Shuffle|Karıştır
Shuffle ships|Gemileri karıştır
Undo|Geri al
Clear|Temizle
Check|Kontrol et
Delete|Sil
⌫ Delete|⌫ Sil
Skip (−5s)|Geç (−5 sn)
+ Tube|+ Tüp
Flag mode|Bayrak modu
■ Fill|■ Boya
× Mark|× İşaretle
▲ Higher|▲ Büyük
▼ Lower|▼ Küçük
✓ Yes|✓ Evet
✕ No|✕ Hayır
Seen|Gördüm
New|Yeni
Roll|At
Hold|Tut
Hit|Kart çek
Stand|Dur
Double|İkiye katla
Deal|Dağıt
Draw cards|Kart değiştir
Pick a row|Bir satır seç
Press Deal|Dağıt'a bas
Tap cards to hold|Tutmak istediğin kartlara dokun
No win|Kazanç yok
Bet 1|Bahis 1
Bet 10|Bahis 10
Bet 25|Bahis 25
Bet 50|Bahis 50
TAP|DOKUN
tap to start|başlamak için dokun
Tap to start|Başlamak için dokun
Tap to launch|Fırlatmak için dokun
Start|Başla
vs|vs
then|sonra
Rock|Taş
Paper|Kâğıt
Scissors|Makas
Make your move|Hamleni yap
Ones|Birler
Twos|İkiler
Threes|Üçler
Fours|Dörtler
Fives|Beşler
Sixes|Altılar
Full house|Full
Four of a kind|Kare
Small straight|Küçük kent
Big straight|Büyük kent
Choice|Şans
Yacht|Yat
Royal flush|Floş royal
Straight flush|Renk kenti
Flush|Floş
Straight|Kent
Three of a kind|Üçlü
Two pair|İki çift
Jacks or better|Vale veya üstü
Blackjack!|Blackjack!
Bust|Battın
Push|Berabere
Dealer busts — you win|Krupiye battı — kazandın
You win|Kazandın
Dealer wins|Krupiye kazandı
Game over|Oyun bitti
You win!|Kazandın!
CPU wins|CPU kazandı
CPU wins.|CPU kazandı.
Victory!|Zafer!
Cleared!|Temizlendi!
Solved!|Çözüldü!
Complete!|Tamamlandı!
Connected!|Bağlandı!
Sorted!|Sıralandı!
Flooded!|Doldu!
Untangled!|Çözüldü!
Peaceful!|Barış sağlandı!
Full tour!|Tam tur!
Perfect!|Mükemmel!
Cracked!|Kırıldı!
Lights out!|Işıklar söndü!
Picture complete!|Resim tamam!
Tower moved!|Kule taşındı!
Escaped!|Kaçtın!
Done!|Bitti!
Time's up|Süre doldu
Out of lives|Canın kalmadı
Out of moves|Hamlen kalmadı
Out of shots|Atışın kalmadı
Out of chips|Çipin kalmadı
Out of credits|Kredin kalmadı
No more moves|Hamle kalmadı
No moves left|Hamle kalmadı
No more jumps|Atlayış kalmadı
No room left|Yer kalmadı
Board full|Tahta doldu
Board is full|Tahta doldu
Board cleared!|Tahta temizlendi!
Round complete|Tur tamamlandı
Streak over|Seri bitti
Not quite|Tam değil
Wrong note|Yanlış nota
Wrong tile|Yanlış kare
Wrong way|Yanlış yön
Wrong|Yanlış
Missed|Kaçırdın
Locked out|Kilitlendin
Stuck|Sıkıştın
Crashed|Çarptın
Crash!|Çarpışma!
Splat!|Şap!
Hit!|Vurdun!
Boom.|Bum.
Caught|Yakalandın
Clash!|Çarpıştı!
Destroyed|Yok edildin
Dropped it|Düşürdün
Escaped|Kaçtı
Fell off|Düştün
Fell!|Düştün!
Ouch|Ah
Overflow|Taştı
Overrun|İstila edildin
Topped out|Tepeye ulaştı
Tower down|Kule yıkıldı
Wiped out|Silindin
All bases lost|Tüm üsler düştü
All found!|Hepsi bulundu!
Fleet lost|Filon battı
Both crashed|İkiniz de çarptınız
You crashed|Sen çarptın
CPU crashed!|CPU çarptı!
You win the match!|Maçı kazandın!
CPU wins the match|Maçı CPU kazandı
The board is yours.|Tahta senin.
Better luck next time.|Bir dahakine.
You took the last stick.|Son çubuğu sen aldın.
The CPU took the last stick.|Son çubuğu CPU aldı.
The house always wins… eventually.|Kasa her zaman kazanır… sonunda.
Start again with 100.|100 ile yeniden başla.
Tie — streak kept|Eşit — seri devam
Nice!|Güzel!
Nice|Güzel
Oops|Hay aksi
Oops — try again|Hay aksi — tekrar dene
Oops — watch again|Hay aksi — tekrar izle
Miss|Iska
Sunk it!|Batırdın!
Your shot|Senin atışın
Tap the sea to fire|Ateş etmek için denize dokun
Your fleet|Filon
The CPU fires back after each shot.|CPU her atışından sonra karşılık verir.
Your move|Sıra sende
Your turn|Sıra sende
Your turn · roll or hold|Sıra sende · at ya da tut
Your turn · close a box to go again|Sıra sende · kutu kapatırsan tekrar oynarsın
CPU is thinking…|CPU düşünüyor…
CPU is rolling…|CPU zar atıyor…
CPU goes again…|CPU tekrar oynuyor…
CPU starts…|CPU başlıyor…
Extra turn!|Ekstra tur!
Box! Go again|Kutu! Tekrar oyna
You must capture|Taş almak zorundasın
Keep jumping!|Atlamaya devam!
A capture is available — you must take it|Alınacak taş var — almak zorundasın
That piece cannot move|O taş hareket edemez
You are dark · captures are mandatory|Koyu taşlar senin · taş almak zorunlu
You are dark · captures are mandatory · tap a piece, then a green dot|Koyu taşlar senin · taş almak zorunlu · bir taşa, sonra yeşil noktaya dokun
You play dark · get five in a row|Koyu taşlar senin · beşini yan yana diz
You play dark · tap a dotted square|Koyu taşlar senin · noktalı bir kareye dokun
Your move · you are orange|Sıra sende · turuncu sensin
Your move · tap a stick to take it and all to its right|Sıra sende · bir çubuğa dokun, sağındakilerle birlikte al
Your pits are on the bottom row · land in your store to go again|Senin çukurların alt sırada · son taş hazinene düşerse tekrar oynarsın
Your pits are on the bottom row · sow counter-clockwise · land in your store to go again|Senin çukurların alt sırada · saatin tersine dağıt · son taş hazinene düşerse tekrar oynarsın
First to 50 · a 1 loses your whole turn total|İlk 50'ye ulaşan kazanır · 1 atarsan o turu kaybedersin
First to 50 · a 1 loses your whole turn total · R / H keys|İlk 50'ye ulaşan kazanır · 1 atarsan o turu kaybedersin · R / H tuşları
Turn total|Tur toplamı
Watch…|İzle…
Counting… tap at 5.000|Sayıyor… 5.000'de dokun
Wait…|Bekle…
TAP!|DOKUN!
Too soon!|Çok erken!
Tap to try again|Tekrar denemek için dokun
When the screen turns green, tap as fast as you can.|Ekran yeşile dönünce olabildiğince hızlı dokun.
Tap to start, then tap again when you think 5 seconds have passed.|Başlamak için dokun, 5 saniye geçti dediğinde tekrar dokun.
What colour is the ink?|Mürekkebin rengi ne?
What was the number?|Sayı neydi?
Correct!|Doğru!
Start typing…|Yazmaya başla…
Blue: same way · Orange: opposite way|Mavi: aynı yön · Turuncu: ters yön
Gold ones are worth 5|Altın olanlar 5 puan
Next|Sıradaki
Wave|Dalga
Hole in one!|Tek vuruşta!
Birdie|Birdie
Par|Par
Swish!|Fileler!
On fire! +2|Alev aldın! +2
PERFECT +2|MÜKEMMEL +2
Seen|Gördüm
word 1|kelime 1
Eat the dots and grow. Avoid the walls and your tail.|Noktaları ye, büyü. Duvarlardan ve kuyruğundan kaç.
Break every brick. You have three lives.|Tüm tuğlaları kır. Üç canın var.
Tap to fly. Mind the gaps.|Uçmak için dokun. Boşluklara dikkat.
First to seven points wins.|Yedi sayıya ilk ulaşan kazanır.
Watch the pattern light up, then repeat it.|Yanan sırayı izle, sonra tekrarla.
Tap Argun as many times as you can in 30 seconds.|30 saniyede Argun'a olabildiğince çok dokun.
Blocks fall faster and faster.|Bloklar gittikçe hızlanıyor.
Miss a dot or catch a square and you lose a life.|Bir noktayı kaçırırsan ya da kare yakalarsan can gider.
Line blocks up perfectly to keep them wide.|Blokları tam hizala ki geniş kalsın.
It gets faster the further you go.|İlerledikçe hızlanır.
Avoid the dark blocks — they blink before they arm.|Koyu bloklardan kaç — tehlikeli olmadan önce yanıp sönerler.
Don't let them reach the bottom.|Aşağıya ulaşmalarına izin verme.
There is always one free lane.|Her zaman bir boş şerit vardır.
Blue platforms move. Grey ones break.|Mavi platformlar hareket eder. Griler kırılır.
Miss three dots and the game ends. One bomb ends it now.|Üç nokta kaçırırsan oyun biter. Tek bomba anında bitirir.
Pull back like a slingshot. Nine holes, par 27.|Sapan gibi geri çek. Dokuz delik, par 27.
Don't fall behind — the screen keeps moving.|Geride kalma — ekran ilerliyor.
Five bubbles escape and it is over.|Beş baloncuk kaçarsa oyun biter.
Tap the board to rotate, drag to move, flick down to drop.|Döndürmek için dokun, kaydırmak için sürükle, bırakmak için aşağı fırlat.
Big rocks split into smaller, faster ones.|Büyük kayalar küçük ve hızlı parçalara bölünür.
The tunnel gets narrower the deeper you go.|Derine indikçe tünel daralır.
It gets heavier with every kick.|Her vuruşta ağırlaşır.
Three in a row and baskets are worth double.|Üst üste üç basket olunca sayılar iki katı.
Use all your pins to clear the level.|Seviyeyi geçmek için tüm iğnelerini kullan.
You are blue. Make the CPU crash into a wall or a trail.|Mavi sensin. CPU'yu bir duvara ya da ize çarptır.
Blasts chain: missiles caught in an explosion explode too.|Patlamalar zincirlenir: patlamaya yakalanan füze de patlar.
You are blue. Score into the top goal.|Mavi sensin. Üstteki kaleye gol at.
A new row drops after a few misses.|Birkaç ıskadan sonra yeni bir sıra iner.
One tap swaps floor and ceiling.|Tek dokunuş zemini ve tavanı değiştirir.
Your paddle shrinks as the ball speeds up.|Top hızlandıkça raketin küçülür.
Miss one or tap white and it's over.|Birini kaçırırsan ya da beyaza dokunursan biter.
Your first tap starts the zigzag.|İlk dokunuşun zikzakı başlatır.
Each hit gives you two more shots.|Her isabet iki atış daha kazandırır.
Pass between the flags. Missing a gate costs a life.|Bayrakların arasından geç. Kapı kaçırmak bir can.
New balls blink before they become dangerous.|Yeni toplar tehlikeli olmadan önce yanıp söner.
Two of the same size merge. Don't stack past the line.|Aynı boydakiler birleşir. Çizgiyi aşma.
The ball speeds up after every wall hit.|Top her duvar vuruşunda hızlanır.
Every solved word adds 4 seconds.|Her çözülen kelime 4 saniye ekler.
Sixty seconds. Mistakes do not count towards your speed.|Altmış saniye. Hatalar hızına sayılmaz.
The more you get right, the faster they flash.|Bildikçe daha hızlı yanıp sönerler.
Trust your gut — counting is too slow.|İçgüdüne güven — saymak çok yavaş.
Starts with 4 numbers. One more each round.|4 sayıyla başlar. Her turda bir fazlası.
Words repeat. Remember them all.|Kelimeler tekrar eder. Hepsini hatırla.
Starts with 3 digits. One more each round.|3 basamakla başlar. Her turda bir fazlası.
Blue = swipe that way. Orange = swipe the opposite way.|Mavi = o yöne kaydır. Turuncu = ters yöne kaydır.
Ignore the colour — only the shape counts.|Renge bakma — sadece şekil önemli.
Each level the path gets one step longer.|Her seviyede yol bir adım uzar.
Targets get smaller and faster.|Hedefler küçülür ve hızlanır.
Pick the right answer before the bar runs out.|Çubuk bitmeden doğru cevabı seç.
Match the colour of the ink. After 15 the labels disappear.|Mürekkebin rengini seç. 15'ten sonra yazılar kaybolur.
The grid grows and the colours get closer.|Izgara büyür, renkler yakınlaşır.
Hit the centre for double points. The zone shrinks every time.|Ortayı vurursan çift puan. Alan her seferinde daralır.
The clock starts when you press play.|Süre oyna'ya basınca başlar.
More tiles each level. Three lives.|Her seviyede daha çok kare. Üç can.
Two minutes. Boxes can be any size.|İki dakika. Kutular her boyutta olabilir.
Arrow keys / WASD · swipe on mobile|Ok tuşları / WASD · telefonda kaydır
Move with mouse, finger or arrow keys · tap / space to launch|Fare, parmak ya da ok tuşlarıyla oynat · fırlatmak için dokun / boşluk
Tap, click or press space to flap|Kanat çırpmak için dokun, tıkla ya da boşluğa bas
Move with mouse, finger or ↑ ↓ · first to 7 wins|Fare, parmak ya da ↑ ↓ ile oynat · 7'ye ilk ulaşan kazanır
Drag anywhere or use ← → to move|Her yerden sürükle ya da ← → kullan
Catch the colour dots · avoid the dark squares · drag or ← →|Renkli noktaları yakala · koyu karelerden kaç · sürükle ya da ← →
Tap, click or press space to drop the block|Bloğu bırakmak için dokun, tıkla ya da boşluğa bas
Tap, click or space to jump · hold for a higher jump|Zıplamak için dokun ya da boşluk · daha yükseğe basılı tut
Tap anywhere or press space to reverse direction|Yön değiştirmek için her yere dokun ya da boşluğa bas
Drag or ← → to move · your ship fires on its own|Sürükle ya da ← → · gemin kendi ateş eder
Tap left / right side, swipe or ← → to switch lanes|Şerit değiştirmek için sol / sağ tarafa dokun, kaydır ya da ← →
Drag / hold left or right side, or ← → to steer · edges wrap|Yönlendirmek için sol / sağ tarafı tut ya da ← → · kenarlardan geçebilirsin
Swipe or drag across the dots · don't touch the dark bombs|Noktaların üstünden kaydır · koyu bombalara dokunma
Drag back from anywhere, release to shoot · 9 holes, fewest strokes wins|Her yerden geri çek, bırakınca vur · 9 delik, en az vuruş kazanır
Tap to hop forward · swipe or arrows to move any direction|İleri zıplamak için dokun · her yöne kaydır ya da ok tuşları
Tap the bubbles · gold ones are worth 5|Baloncuklara dokun · altın olanlar 5 puan
← → move · ↑ rotate · ↓ soft drop · space hard drop|← → hareket · ↑ döndür · ↓ hızlandır · boşluk bırak
Click to open · right-click or long-press to flag|Açmak için tıkla · bayrak için sağ tık ya da basılı tut
Find all 8 pairs in as few moves as you can|8 çifti olabildiğince az hamlede bul
Watch the pattern, then tap it back · keys 1–4 work too|Sırayı izle, sonra tekrarla · 1–4 tuşları da olur
30 seconds · tap Argun as fast as you can|30 saniye · Argun'a olabildiğince hızlı dokun
Tapping a light flips it and its four neighbours|Bir ışığa dokunmak onu ve dört komşusunu değiştirir
Tap a tile next to the gap · arrows or swipe work too|Boşluğun yanındaki taşa dokun · ok tuşları ya da kaydırma da olur
Pick a cell, then a number · keyboard 1–9 and arrows work too|Bir kare, sonra bir sayı seç · klavyede 1–9 ve oklar da olur
Numbers show runs of filled squares in each row and column · drag to paint|Sayılar her satır ve sütundaki dolu kare gruplarını gösterir · boyamak için sürükle
Flood spreads from the top-left corner · keys 1–6 work too|Renk sol üst köşeden yayılır · 1–6 tuşları da olur
Tap a group of 2+ · bigger groups score much more · clear the board for a bonus|2+ gruba dokun · büyük gruplar çok daha fazla puan · tahtayı temizlersen bonus
Swipe a gem, or tap two neighbours to swap · 30 moves|Bir taşı kaydır ya da yan yana iki taşa dokun · 30 hamle
Drag pieces onto the board · full rows and columns clear|Parçaları tahtaya sürükle · dolan satır ve sütunlar silinir
Swipe or use arrows · you glide until the next junction|Kaydır ya da okları kullan · bir sonraki kavşağa kadar kayarsın
Tap a peg to lift its top disk, tap another to drop it · never a big disk on a small one · keys 1–3|Üstteki diski almak için bir çubuğa, bırakmak için diğerine dokun · büyük disk küçüğün üstüne konmaz · 1–3 tuşları
Tap a peg, then a highlighted hole to jump over a neighbour|Bir çiviye, sonra işaretli deliğe dokun ve komşunun üstünden atla
● right colour, right spot · ○ right colour, wrong spot · colours can repeat|● doğru renk, doğru yer · ○ doğru renk, yanlış yer · renkler tekrar edebilir
Type or tap letters · six mistakes and it's over|Harfleri yaz ya da dokun · altı hatada oyun biter
Tap the board to play again|Tekrar oynamak için tahtaya dokun
Tap a stick to take it and every stick to its right in that row|Bir çubuğa dokun, o sıradaki sağındakilerle birlikte al
Tap cards to hold them, then Draw cards · jacks or better pays · space to deal/draw|Tutmak istediğin kartlara dokun, sonra Kart değiştir · vale veya üstü kazandırır · boşluk ile dağıt/değiştir
Dealer stands on 17 · blackjack pays 3:2 · H / S / D keys|Krupiye 17'de durur · blackjack 3:2 öder · H / S / D tuşları
Ties keep your streak · aces are high · ↑ / ↓ keys|Eşitlik seriyi bozmaz · as en büyüktür · ↑ / ↓ tuşları
Play a bottom card one higher or lower than the waste · tap the stock when stuck · no wrap-around|Atıktakinden bir büyük ya da küçük alt kartı oyna · takılınca desteye dokun · K–A geçişi yok
First to 5 wins the match · the CPU studies your habits · keys 1 2 3|5'e ilk ulaşan maçı kazanır · CPU alışkanlıklarını öğrenir · 1 2 3 tuşları
Tap dice to hold them · then pick a row to score · bonus 35 for 63+ in the top half|Tutmak için zarlara dokun · sonra puan için bir satır seç · üst bölümde 63+ için 35 bonus
Hold anywhere to aim &amp; fire · or ← → to turn and space to fire|Nişan alıp ateş etmek için basılı tut · ya da ← → ile dön, boşlukla ateş et
Hold anywhere to aim & fire · or ← → to turn and space to fire|Nişan alıp ateş etmek için basılı tut · ya da ← → ile dön, boşlukla ateş et
Hold anywhere (or space) to fly up · release to drop|Yükselmek için basılı tut (ya da boşluk) · bırakınca düşersin
Tap the ball to kick it up · tap its side to send it sideways|Yukarı tekmelemek için topa dokun · yana göndermek için kenarına dokun
Swipe up from the ball to shoot · aim with the angle of your swipe|Atmak için toptan yukarı kaydır · kaydırma açısıyla nişan al
Tap or space to throw · don't hit another pin|Atmak için dokun ya da boşluk · başka iğneye çarpma
Swipe or arrows to steer · tap left / right half to turn · first to 3|Kaydır ya da oklarla yönlendir · dönmek için sol / sağ yarıya dokun · 3'e ilk ulaşan kazanır
Tap the sky to fire a blast · protect your three bases|Patlatmak için gökyüzüne dokun · üç üssünü koru
Drag your mallet in the bottom half · first to 5|Raketini alt yarıda sürükle · 5'e ilk ulaşan kazanır
Drag to aim, release to shoot · bounce off the walls · match 3+|Nişan için sürükle, bırakınca at · duvarlardan sektir · 3+ eşleştir
Tap, click or space to flip between floor and ceiling|Zemin ve tavan arasında geçmek için dokun, tıkla ya da boşluk
Move your finger or mouse around the ring · or hold ← →|Parmağını ya da fareni halkanın çevresinde gezdir · ya da ← → basılı tut
Tap the dark tiles from the bottom up · keys D F J K|Koyu karelere aşağıdan yukarı dokun · D F J K tuşları
Tap or space to switch direction at each corner|Her köşede yön değiştirmek için dokun ya da boşluk
Drag back from anywhere to aim and set power · release to fire|Nişan ve güç için her yerden geri çek · bırakınca ateş
Drag or hold left / right side · ← → keys · avoid the trees|Sürükle ya da sol / sağ tarafı tut · ← → tuşları · ağaçlardan kaç
Drag anywhere — your dot moves with your finger · grab stars for +5|Her yerden sürükle — noktan parmağınla hareket eder · yıldızlar +5
Move to aim, tap / release to drop · same sizes merge|Nişan için gezdir, bırakmak için dokun · aynı boydakiler birleşir
Drag or ← → to move · hit the moving target for +3|Sürükle ya da ← → · hareketli hedefi vur +3
Drag across a word — any direction, even backwards|Kelimenin üstünden sürükle — her yön olur, tersten bile
Tap letters to spell the word · or just type it|Kelimeyi oluşturmak için harflere dokun · ya da yaz
Tap tiles to rotate · light up the whole network from the source|Döndürmek için karelere dokun · tüm ağı kaynaktan aydınlat
Tap to cycle ● / ■ · no three in a row · equal counts in every row and column · no identical rows|● / ■ için dokun · yan yana üç olmaz · her satır ve sütunda eşit sayı · aynı iki satır olmaz
Tap a tube, then another to pour · only onto the same colour or into an empty tube|Bir tüpe, sonra diğerine dokunup dök · sadece aynı rengin üstüne ya da boş tüpe
Tap a column (or keys 1–5) to drop · equal neighbours merge and double|Bırakmak için bir sütuna dokun (ya da 1–5) · eşit komşular birleşip ikiye katlanır
Tap any square to start · move like a chess knight · never land twice|Başlamak için bir kareye dokun · satrançtaki at gibi git · bir kareye iki kez basma
Place one queen per row and column · no two on the same diagonal|Her satır ve sütuna bir vezir koy · ikisi aynı çaprazda olmasın
Drag a box around numbers that sum to 10 · each cleared number = 1 point|Toplamı 10 olan sayıların çevresine kutu çiz · her silinen sayı = 1 puan
Drag the dots around · red lines are crossing|Noktaları sürükle · kırmızı çizgiler kesişiyor
Each row and column uses every number once · arrows point to the smaller number|Her satır ve sütunda her sayı bir kez · oklar küçük sayıyı gösterir
Start on the dot and drag through every open square · drag back to undo|Noktadan başla, tüm açık karelerden geç · geri almak için geri sürükle
Type each word and press space · the clock starts with your first key|Her kelimeyi yaz ve boşluğa bas · süre ilk tuşla başlar
Dots flash for a moment — how many were there? · keys 1–4|Noktalar bir an görünür — kaç taneydi? · 1–4 tuşları
Tap the side with more dots · ← → keys · wrong answers cost 3 seconds|Daha çok nokta olan tarafa dokun · ← → tuşları · yanlış cevap 3 saniye
Tap the numbers in order from 1 · after the first tap the rest are hidden|1'den başlayarak sırayla dokun · ilk dokunuştan sonra diğerleri gizlenir
Keys: S = seen · N = new · three mistakes and it's over|Tuşlar: S = gördüm · N = yeni · üç hatada biter
Memorise the number, then type it back · keyboard works too|Sayıyı ezberle, sonra yaz · klavye de olur
Swipe on the board or use arrow keys · be quick|Tahtada kaydır ya da ok tuşlarını kullan · hızlı ol
Use one finger or several · space bar works too|Bir ya da birkaç parmak kullan · boşluk tuşu da olur
Does this card match the previous one? · ← no · → yes|Bu kart öncekiyle aynı mı? · ← hayır · → evet
The clock disappears after one second · tap or space|Saat bir saniye sonra kaybolur · dokun ya da boşluk
Watch the path light up, then tap it in the same order|Yolun yanışını izle, sonra aynı sırayla dokun
5 rounds · tap, click or press space|5 tur · dokun, tıkla ya da boşluğa bas
30 seconds · missed clicks cost accuracy|30 saniye · ıskalar isabeti düşürür
Right answers add time, wrong ones take it away · keys 1–4|Doğrular süre ekler, yanlışlar götürür · 1–4 tuşları
Ignore what the word says · keys 1–4|Kelimenin ne yazdığına bakma · 1–4 tuşları
Tap the tile that's a slightly different shade · wrong taps cost 3s|Biraz farklı tondaki kareye dokun · yanlış dokunuş 3 sn
Tap, click or press space when the marker is inside the zone|İmleç alanın içindeyken dokun, tıkla ya da boşluğa bas
Find and tap the numbers in order, 1 → 25|Sayıları sırayla bul ve dokun, 1 → 25
Watch the tiles, then tap them back in any order|Kareleri izle, sonra istediğin sırayla dokun
Watch the light up, then tap it in the same order|Yanışı izle, sonra aynı sırayla dokun
Not found|Bulunamadı`;

  const DICT = new Map();
  RAW.split('\n').forEach(l => { const i = l.indexOf('|'); if (i > 0) DICT.set(l.slice(0, i), l.slice(i + 1)) });
  const NAMES = new Map();
  const N3 = { Rock: 'Taş', Paper: 'Kâğıt', Scissors: 'Makas' };

  // [regex, function(match) -> tr]
  const RX = [
    [/^Score (\d+)$/, m => `Skor ${m[1]}`],
    [/^Score (\d+) · (\d+) lines$/, m => `Skor ${m[1]} · ${m[2]} satır`],
    [/^(\d+) lines$/, m => `${m[1]} satır`],
    [/^Final score (\d+)$/, m => `Son skor ${m[1]}`],
    [/^Distance (\d+)$/, m => `Mesafe ${m[1]}`],
    [/^Height (\d+)$/, m => `Yükseklik ${m[1]}`],
    [/^Level (\d+)$/, m => `Seviye ${m[1]}`],
    [/^Level (\d+) · score (\d+)$/, m => `Seviye ${m[1]} · skor ${m[2]}`],
    [/^Wave (\d+)$/, m => `Dalga ${m[1]}`],
    [/^Wave (\d+) · score (\d+)$/, m => `Dalga ${m[1]} · skor ${m[2]}`],
    [/^Round (\d+)$/, m => `Tur ${m[1]}`],
    [/^Round (\d+)\/5$/, m => `Tur ${m[1]}/5`],
    [/^(\d+) moves$/, m => `${m[1]} hamle`],
    [/^(\d+)s$/, m => `${m[1]} sn`],
    [/^(\d+) mistakes$/, m => `${m[1]} hata`],
    [/^(\d+) (gates|hits|kicks|points|saves|tiles|strokes|cards left|seconds|taps)$/, m => `${m[1]} ${{ gates: 'kapı', hits: 'isabet', kicks: 'vuruş', points: 'puan', saves: 'kurtarış', tiles: 'kare', strokes: 'vuruş', 'cards left': 'kart kaldı', seconds: 'saniye', taps: 'dokunuş' }[m[2]]}`],
    [/^([\d.]+) seconds$/, m => `${m[1]} saniye`],
    [/^([\d.]+) taps per second$/, m => `saniyede ${m[1]} dokunuş`],
    [/^([\d.]+) per second$/, m => `saniyede ${m[1]}`],
    [/^(\d+) targets hit$/, m => `${m[1]} hedef vuruldu`],
    [/^(\d+) peg(s?) left$/, m => `${m[1]} çivi kaldı`],
    [/^(\d+) of (\d+) squares$/, m => `${m[2]} karenin ${m[1]} tanesi`],
    [/^All (\d+) squares$/, m => `${m[1]} karenin hepsi`],
    [/^(\d+) squares in one line$/, m => `Tek çizgide ${m[1]} kare`],
    [/^(\d+) dots, (\d+) lines$/, m => `${m[1]} nokta, ${m[2]} çizgi`],
    [/^(\d+) queens placed$/, m => `${m[1]} vezir yerleşti`],
    [/^(\d+) correct of (\d+) words$/, m => `${m[2]} kelimeden ${m[1]} doğru`],
    [/^(\d+) WPM$/, m => `${m[1]} K/DK`],
    [/^(\d+) taps$/, m => `${m[1]} dokunuş`],
    [/^(\d+)% filled$/, m => `%${m[1]} doldu`],
    [/^(\d+)% accuracy$/, m => `%${m[1]} isabet`],
    [/^(\d+) moves · perfect is (\d+)$/, m => `${m[1]} hamle · en iyisi ${m[2]}`],
    [/^Solved in (\d+) moves$/, m => `${m[1]} hamlede çözüldü`],
    [/^(\d+) strokes$/, m => `${m[1]} vuruş`],
    [/^par 27$/, () => 'par 27'],
    [/^first to 3$/, () => "3'e ilk ulaşan kazanır"],
    [/^You (dodged|caught|collected|popped|sliced|solved|spotted|cleared) (\d+)( numbers)?$/, m => `${{ dodged: 'Kaçtığın', caught: 'Yakaladığın', collected: 'Topladığın', popped: 'Patlattığın', sliced: 'Kestiğin', solved: 'Çözdüğün', spotted: 'Bulduğun', cleared: 'Sildiğin' }[m[1]]}: ${m[2]}`],
    [/^You crossed (\d+) rows$/, m => `${m[1]} şerit geçtin`],
    [/^You passed (\d+) cars$/, m => `${m[1]} araba geçtin`],
    [/^You reached level (\d+)$/, m => `${m[1]}. seviyeye ulaştın`],
    [/^You reached round (\d+)$/, m => `${m[1]}. tura ulaştın`],
    [/^You remembered (\d+) (numbers|digits)$/, m => `${m[1]} ${m[2] == 'digits' ? 'basamak' : 'sayı'} hatırladın`],
    [/^You got (\d+) in a row$/, m => `Üst üste ${m[1]} bildin`],
    [/^You solved (\d+)$/, m => `Çözdüğün: ${m[1]}`],
    [/^last word: “(.+)”$/, m => `son kelime: “${m[1]}”`],
    [/^The word was “(.+)”$/, m => `Kelime: “${m[1]}”`],
    [/^streak (\d+)$/, m => `seri ${m[1]}`],
    [/^In (\d+) guess(es)?$/, m => `${m[1]} tahminde`],
    [/^Fleet sunk in (\d+) shots$/, m => `Filo ${m[1]} atışta battı`],
    [/^The CPU sank you in (\d+) shots$/, m => `CPU seni ${m[1]} atışta batırdı`],
    [/^With (\d+) cards to spare$/, m => `${m[1]} kart artırarak`],
    [/^(\d+) cards left$/, m => `${m[1]} kart kaldı`],
    [/^Tap the (\d+) tiles$/, m => `${m[1]} kareye dokun`],
    [/^CPU holds (\d+)$/, m => `CPU ${m[1]} ile durdu`],
    [/^(You|CPU) rolled a 1 — turn lost$/, m => `${m[1] == 'You' ? 'Sen' : 'CPU'} 1 attı — tur kaybedildi`],
    [/^(You have|CPU has) no move — pass$/, m => `${m[1] == 'You have' ? 'Hamlen yok' : 'CPU’nun hamlesi yok'} — pas`],
    [/^(Rock|Paper|Scissors) beats (Rock|Paper|Scissors)$/, m => `${N3[m[1]]}, ${N3[m[2]]} karşısında kazanır`],
    [/^(.+) — win (\d+)$/, m => `${T(m[1])} — kazanç ${m[2]}`],
    [/^Roll \((\d+) left\)$/, m => `At (${m[1]} hak)`],
    [/^Hints: (on|off)$/, m => `İpucu: ${m[1] == 'on' ? 'açık' : 'kapalı'}`],
    [/^Next: (\d+) disks$/, m => `Sıradaki: ${m[1]} disk`],
    [/^Next: (\d+)×(\d+)$/, m => `Sıradaki: ${m[1]}×${m[2]}`],
    [/^Next: (\d+) queens$/, m => `Sıradaki: ${m[1]} vezir`],
    [/^Bet (\d+)$/, m => `Bahis ${m[1]}`],
    [/^Wind ([→←]) ([\d.]+)$/, m => `Rüzgâr ${m[1]} ${m[2]}`],
    [/^word (\d+)$/, m => `kelime ${m[1]}`],
    [/^(\d+) ms (early|late)$/, m => `${m[1]} ms ${m[2] == 'early' ? 'erken' : 'geç'}`],
    [/^(perfect!|great|good|keep trying)$/, m => ({ 'perfect!': 'kusursuz!', great: 'harika', good: 'iyi', 'keep trying': 'denemeye devam' }[m[1]])],
    [/^tap to go again$/, () => 'tekrar için dokun'],
    [/^tap to continue$/, () => 'devam için dokun'],
    [/^Average of 5$/, () => '5 turun ortalaması'],
    [/^(lightning ⚡|sharp|solid|keep practising)$/, m => ({ 'lightning ⚡': 'şimşek ⚡', sharp: 'keskin', solid: 'sağlam', 'keep practising': 'çalışmaya devam' }[m[1]])],
    [/^Sum: (\d+)$/, m => `Toplam: ${m[1]}`],
    [/^\+(\d+)$/, m => `+${m[1]}`],
    [/^The code was$/, () => 'Şifre şuydu'],
    [/^(.+[.!]) Tap the board to play again$/, m => `${T(m[1])} Tekrar oynamak için tahtaya dokun`]
  ];

  function T(s) {
    if (lang !== 'tr' || s == null) return s;
    s = String(s);
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if (!core || !/[A-Za-z]/.test(core)) return s;
    let out = one(core);
    if (out == null && core.includes(' · ')) { const parts = core.split(' · ').map(p => one(p)); if (parts.some(p => p != null)) out = core.split(' · ').map((p, i) => parts[i] ?? p).join(' · ') }
    return out == null ? s : lead + out + trail;
  }
  function one(s) {
    if (DICT.has(s)) return DICT.get(s);
    if (NAMES.has(s)) return NAMES.get(s);
    for (const [rx, f] of RX) { const m = s.match(rx); if (m) return f(m) }
    return null;
  }

  // translate DOM
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);
  function walk(root) {
    if (lang !== 'tr' || !root) return;
    if (root.nodeType === 3) { const t = T(root.data); if (t !== root.data) root.data = t; return }
    if (root.nodeType !== 1 || SKIP.has(root.nodeName) || root.closest && root.closest('[data-notr]')) return;
    if (root.placeholder) { const p = T(root.placeholder); if (p !== root.placeholder) root.placeholder = p }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => SKIP.has(n.parentNode.nodeName) || (n.parentNode.closest && n.parentNode.closest('[data-notr]')) ? 2 : 1 });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(n => { const t = T(n.data); if (t !== n.data) n.data = t });
  }
  function observe() {
    if (lang !== 'tr') return;
    walk(document.body);
    new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk) }))
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  window.I18N = {
    lang, T,
    pick: (en, tr) => lang === 'tr' && tr != null ? tr : en,
    addNames(map) { Object.entries(map).forEach(([en, tr]) => tr && NAMES.set(en, tr)) },
    set(l) { if (window.DIL) DIL.set(l); else try { localStorage.setItem('ag-lang', l) } catch (e) {} location.reload() },
    switcher() {
      const d = document.createElement('div'); d.className = 'lang'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language'); d.dataset.notr = '';
      d.innerHTML = `<button data-l="en" class="${lang == 'en' ? 'on' : ''}">EN</button><button data-l="tr" class="${lang == 'tr' ? 'on' : ''}">TR</button>`;
      d.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.l !== lang) I18N.set(b.dataset.l) };
      return d;
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe); else observe();
})();
