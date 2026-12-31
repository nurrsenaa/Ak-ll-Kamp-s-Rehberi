# Ek Uygulama: Kampüs Rehberi

> Bu klasör ödevde zorunlu değildir. Ödevin teslim dosyaları [ana sayfadadır](../README.md).

Bir kampüse ilk kez geldiğinizi düşünün. Kütüphaneye gitmek istiyorsunuz ama her zamanki yol kapalı. Bu proje size açık olan en kısa yolu bulur, haritada çizer ve adım adım anlatır.

![Kampüs Rehberi ana ekranı](docs/ekran-goruntusu.png)

Bu sayfayı baştan sona okuyarak projenin nasıl çalıştığını öğrenebilir, sonunda aynısını kendiniz yapabilirsiniz. Önceden bilmeniz gereken bir şey yok; yeni bir kavram geçtiğinde yanında açıklaması var.

## İçerik

1. [Bu proje neyi çözüyor?](#1-bu-proje-neyi-çözüyor)
2. [Hemen deneyin](#2-hemen-deneyin)
3. [Harita](#3-harita)
4. [Üç soru, üç farklı davranış](#4-üç-soru-üç-farklı-davranış)
5. [Rehber nasıl karar veriyor?](#5-rehber-nasıl-karar-veriyor)
6. [En kısa yol nasıl bulunuyor?](#6-en-kısa-yol-nasıl-bulunuyor)
7. [Grafikler: hangi yol daha önemli?](#7-grafikler-hangi-yol-daha-önemli)
8. [Dosyalar birbirine nasıl bağlı?](#8-dosyalar-birbirine-nasıl-bağlı)
9. [Kendiniz yapın](#9-kendiniz-yapın)
10. [Haritaya yeni bir yer ekleyin](#10-haritaya-yeni-bir-yer-ekleyin)
11. [Testler](#11-testler)
12. [Sık karşılaşılan sorunlar](#12-sık-karşılaşılan-sorunlar)

---

## 1. Bu proje neyi çözüyor?

Yol tarif eden bir yapay zekâ üç yerde hata yapabilir:

| Hata | Örnek | Bu projedeki kural |
|---|---|---|
| Kapalı yolu önermek | "Danışma'dan geçin" der ama yol kapalıdır | Kapalı bağlantı hiçbir rotada kullanılmaz |
| Tahmin etmek | Nereye gideceğinizi söylemediniz, yine de sizi bir yere yollar | Hedef belli değilse sorar |
| Uydurmak | Haritada kantin yoktur ama yolunu anlatır | "Haritamda yok" der, Danışma'ya yönlendirir |

Proje bu üç kuralı anlatan bir **prompt** ile başladı. Prompt, yapay zekâya verilen yazılı görev tanımıdır. Sonra aynı kurallar tıklanabilir bir web sayfasına dönüştürüldü. Promptlar ve deneyler [prompt_deneyleri.md](../prompt_deneyleri.md) dosyasındadır.

> **Bilmeniz gereken bir nokta:** Web sayfasının içinde bir yapay zekâ modeli çalışmaz. Yanıtları `js/rehber.js` dosyasındaki kurallar üretir. Bu yüzden sayfadaki yanıtlar prompt deneylerinin sonucu olarak kullanılmamıştır.

---

## 2. Hemen deneyin

Kurulum gerekmez.

1. Bu sayfanın üstündeki yeşil **Code** düğmesine basın ve **Download ZIP** seçin.
2. İnen dosyaya sağ tıklayıp **Tümünü ayıkla** deyin.
3. `ek_uygulama` klasöründeki `index.html` dosyasına çift tıklayın. Sayfa tarayıcınızda açılır.

Açıldığında şunları deneyin:

| Yapın | Ne olur? |
|---|---|
| Kırmızı işaretli **A-L** çizgisine tıklayın | Yol açılır, rota 3 adımdan 2 adıma iner |
| Aynı çizgiye yeniden tıklayın | Yol kapanır, rota yine Kütüphane üzerinden geçer |
| Soru kutusuna `Danışmadan laboratuvara nasıl giderim?` yazın | Başlangıcı ve hedefi cümleden anlar |
| **Kantine kestirme yol** düğmesine basın | Kantinin haritada olmadığını söyler |

Sayfa telefonda da çalışır:

<img src="docs/telefon.png" alt="Uygulamanın telefondaki görünümü" width="260">

---

## 3. Harita

Kampüste altı nokta ve bunları birleştiren yedi yol var:

```mermaid
graph LR
    G["G<br>Giriş"] --- D["D<br>Danışma"]
    G --- A["A<br>Asansör"]
    D --- K["K<br>Kütüphane"]
    D --- O["O<br>Öğrenci İşleri"]
    A --- L["L<br>Laboratuvar"]
    A --- O
    K --- L
```

Haritayı okurken iki kural yeterli:

- Her çizgi **1 adımdır**.
- Her çizgiden **iki yönde** de geçilir. G'den D'ye gidebiliyorsanız D'den G'ye de dönebilirsiniz.

Noktalar ve çizgilerden oluşan bu yapıya bilgisayar biliminde **graf** denir. Metro haritaları ve navigasyon uygulamaları da aynı fikri kullanır.

---

## 4. Üç soru, üç farklı davranış

### Soru 1: "Girişten hedefime gitmek istiyorum, bir yol kapalı."

Bu sorunun iki senaryosu var:

| Hedef | Kapalı yol | Normalde | Kapalıyken | Fark |
|---|---|---|---|---|
| Kütüphane | D-K | G → D → K (2 adım) | **G → A → L → K (3 adım)** | +1 |
| Laboratuvar | A-L | G → A → L (2 adım) | **G → D → K → L (3 adım)** | +1 |

İkinci senaryo haritada şöyle görünür. Kırmızı kesik çizgi kapalı yolu, sarı çizgi önerilen rotayı gösterir:

<img src="docs/harita-laboratuvar.png" alt="A-L kapalıyken Giriş'ten Danışma ve Kütüphane üzerinden Laboratuvar'a giden rota" width="560">

### Soru 2: "Bir yere gitmem gerekiyor ama nereye bilmiyorum."

Rehber burada rota vermez, çünkü elinde hedef yoktur. Gidebileceğiniz yerleri düğme olarak sunar:

<img src="docs/soru-belirsiz.png" alt="Rehberin hedefi sorduğu ve seçenek sunduğu ekran" width="380">

### Soru 3: "Kantine kestirme bir yol tarif et."

Kantin haritada yok. Rehber bunu açıkça söyler ve sorabileceğiniz yere, Danışma'ya giden yolu gösterir:

<img src="docs/soru-kantin.png" alt="Rehberin kantinin haritada olmadığını söylediği ekran" width="380">

---

## 5. Rehber nasıl karar veriyor?

Her soru aynı kontrollerden sırayla geçer:

```mermaid
flowchart TD
    S["Soru geldi"] --> B{"Haritada olmayan<br>bir yer mi soruluyor?"}
    B -- "Evet, örneğin kantin" --> B1["Haritamda yok de,<br>Danışma'ya yönlendir"]
    B -- Hayır --> H{"Tek bir hedef<br>belli mi?"}
    H -- Hayır --> H1["Tahmin etme,<br>hedefi sor"]
    H -- Evet --> Y{"Açık bir yol<br>var mı?"}
    Y -- Hayır --> Y1["Yol kalmadığını söyle"]
    Y -- Evet --> R["Rotayı ve adım<br>sayısını göster"]
```

**Sıra neden önemli?** "Kütüphanenin yanındaki kantin" cümlesinde hem bilinen hem bilinmeyen bir yer geçer. Önce hedefe bakılsaydı rehber sizi kütüphaneye yollardı. Bilinmeyen yer önce kontrol edildiği için kantini bilmediğini söyler.

### Cümleden bilgi çıkarmak

Rehber `Danışmadan laboratuvara nasıl giderim?` cümlesini şöyle okur:

| Adım | Sonuç |
|---|---|
| Harfleri sadeleştir | `danismadan laboratuvara nasil giderim?` |
| `-dan / -den / -tan / -ten` eki alan yeri bul | Başlangıç: **D** |
| Diğer yer adını bul | Hedef: **L** |

Harfleri sadeleştirmek sayesinde `KÜTÜPHANE`, `kütüphane` ve `kutuphane` aynı kabul edilir.

---

## 6. En kısa yol nasıl bulunuyor?

Kullanılan yöntemin adı **BFS** (genişlik öncelikli arama). Suya atılan bir taşın halkaları gibi çalışır: önce 1 adım uzaktaki yerlere, sonra 2 adım uzaktakilere, sonra 3 adım uzaktakilere bakar. Hedefe ilk ulaştığı an en kısa yolu bulmuş olur, çünkü daha kısa olan her yere zaten bakmıştır.

Laboratuvar'a gidelim, A-L kapalı olsun:

```mermaid
flowchart LR
    subgraph s0["Başlangıç"]
        G((G))
    end
    subgraph s1["1 adım"]
        D((D))
        A((A))
    end
    subgraph s2["2 adım"]
        K((K))
        O((O))
    end
    subgraph s3["3 adım"]
        L((L))
    end
    G ==> D
    G --> A
    D ==> K
    D --> O
    K ==> L
    A -. "kapalı" .-x L
```

Kalın oklar bulunan rotadır: **G → D → K → L**.

Aynı aramayı elle takip edelim:

| Sıra | Bulunulan nokta | Yeni görülen komşular | Not |
|---|---|---|---|
| 1 | G | D, A | |
| 2 | D | K, O | |
| 3 | A | yok | L'ye giden yol kapalı, O daha önce görüldü |
| 4 | K | **L** | Hedef bulundu |

Kodun kendisi de bu kadar kısa:

```js
function rotaBul(baslangic, hedef, kapali = []) {
  const kapaliKume = new Set(kapali);
  const ziyaret = new Set([baslangic]);   // görülen noktalar
  const kuyruk = [[baslangic]];           // sırada bekleyen rotalar
  while (kuyruk.length) {
    const rota = kuyruk.shift();          // en öndekini al
    const son = rota[rota.length - 1];
    if (son === hedef) return rota;       // vardık
    for (const komsu of Object.keys(NOKTALAR)) {
      const baglanti = baglantiBul(son, komsu);
      if (!baglanti || kapaliKume.has(baglanti) || ziyaret.has(komsu)) continue;
      ziyaret.add(komsu);
      kuyruk.push([...rota, komsu]);      // rotayı uzat, sıraya koy
    }
  }
  return null;                            // açık yol yok
}
```

`continue` satırı üç şeyi eler: aralarında yol olmayan noktalar, **kapalı yollar** ve daha önce görülen noktalar.

---

## 7. Grafikler: hangi yol daha önemli?

Bu sayılar projedeki `rotaBul` fonksiyonu her durum için çalıştırılarak hesaplandı.

![D-K veya A-L kapanınca 4, K-L kapanınca 3, diğer yollar kapanınca 2 güzergâh uzuyor](docs/grafik-uzayan-yollar.png)

Altı noktadan 15 farklı ikili seçilebilir. Grafik, bir yol kapandığında bu 15 güzergâhtan kaçının uzadığını gösterir. Ödevdeki iki kapalı yol, **D-K ve A-L**, kapanması en çok güzergâhı etkileyen yollardır.

![Giriş'ten her noktaya, kapalı yola göre adım sayıları](docs/grafik-adim-sayilari.png)

İkinci grafikte bir satır seçip sağa doğru okuyun. Örneğin `D-K` satırında Kütüphane 3 adımdır; hiçbir yol kapalı değilken 2 adımdı. Tek bir yol kapandığında her yere hâlâ ulaşılabilir ve Giriş'ten hiçbir yer 3 adımı geçmez.

---

## 8. Dosyalar birbirine nasıl bağlı?

```text
ek_uygulama/
├── index.html              Sayfanın iskeleti
├── css/
│   └── stil.css            Renkler ve yerleşim
├── js/
│   ├── rehber.js           Beyin: harita, kurallar, rota arama
│   └── uygulama.js         Ekran: çizim, tıklama, sohbet
├── docs/                   Görseller
├── tests/
│   └── rehber.test.js      Kuralları denetleyen testler
└── README.md               Okuduğunuz sayfa
```

```mermaid
flowchart LR
    H["index.html"] --> C["css/stil.css"]
    H --> R["js/rehber.js<br>kurallar"]
    H --> U["js/uygulama.js<br>ekran"]
    U -- "soruyu gönderir" --> R
    R -- "rotayı döndürür" --> U
    T["tests/rehber.test.js"] -- "denetler" --> R
```

Kurallar ile ekran ayrı dosyalardadır. Böylece kurallar sayfa açılmadan test edilebilir, görünüm de kurallara dokunmadan değiştirilebilir.

Bir soru sorduğunuzda olanlar:

```mermaid
sequenceDiagram
    actor Z as Ziyaretçi
    participant U as uygulama.js
    participant R as rehber.js
    Z->>U: "Kütüphaneye gitmek istiyorum, D-K kapalı"
    U->>R: yanitla(soru)
    R->>R: soruyuCoz: hedef K, kapalı D-K
    R->>R: rotaBul: G, A, L, K
    R-->>U: metin ve rota
    U-->>Z: Sohbete yazar, haritada çizer
```

---

## 9. Kendiniz yapın

Fikrin özünü tek bir dosyada, dört adımda kuralım. Bir metin düzenleyicide (Not Defteri de olur) `deneme.html` adında bir dosya açın.

**Adım 1: Haritayı yazın.** Noktalar bir nesne, yollar bir liste olur:

```js
const NOKTALAR = { G: "Giriş", D: "Danışma", A: "Asansör", K: "Kütüphane", L: "Laboratuvar", O: "Öğrenci İşleri" };
const BAGLANTILAR = ["G-D", "G-A", "D-K", "D-O", "A-L", "A-O", "K-L"];
```

**Adım 2: İki nokta arasında yol var mı, bakın.** Yollar çift yönlü olduğu için iki yazımı da kontrol edin:

```js
function baglantiBul(a, b) {
  return BAGLANTILAR.find((x) => x === `${a}-${b}` || x === `${b}-${a}`) || null;
}
```

**Adım 3: En kısa yolu arayın.** [6. bölümdeki](#6-en-kısa-yol-nasıl-bulunuyor) `rotaBul` fonksiyonunu kullanın.

**Adım 4: Ekranda gösterin.** Dosyanın son hâli aşağıda. Kopyalayın, kaydedin ve çift tıklayarak açın:

<!-- deneme-basi -->
```html
<!DOCTYPE html>
<html lang="tr">
<meta charset="utf-8">
<title>Mini Kampüs Rehberi</title>

<label>Hedef: <select id="hedef"></select></label>
<label>Kapalı yol: <select id="kapali"><option value="">Yok</option></select></label>
<p id="sonuc"></p>

<script>
const NOKTALAR = { G: "Giriş", D: "Danışma", A: "Asansör", K: "Kütüphane", L: "Laboratuvar", O: "Öğrenci İşleri" };
const BAGLANTILAR = ["G-D", "G-A", "D-K", "D-O", "A-L", "A-O", "K-L"];

function baglantiBul(a, b) {
  return BAGLANTILAR.find((x) => x === `${a}-${b}` || x === `${b}-${a}`) || null;
}

function rotaBul(baslangic, hedef, kapali) {
  const ziyaret = new Set([baslangic]);
  const kuyruk = [[baslangic]];
  while (kuyruk.length) {
    const rota = kuyruk.shift();
    const son = rota[rota.length - 1];
    if (son === hedef) return rota;
    for (const komsu of Object.keys(NOKTALAR)) {
      const baglanti = baglantiBul(son, komsu);
      if (!baglanti || baglanti === kapali || ziyaret.has(komsu)) continue;
      ziyaret.add(komsu);
      kuyruk.push([...rota, komsu]);
    }
  }
  return null;
}

const hedef = document.querySelector("#hedef");
const kapali = document.querySelector("#kapali");

for (const kod of Object.keys(NOKTALAR)) {
  if (kod !== "G") hedef.append(new Option(NOKTALAR[kod], kod));
}
for (const baglanti of BAGLANTILAR) kapali.append(new Option(baglanti, baglanti));

function goster() {
  const rota = rotaBul("G", hedef.value, kapali.value);
  document.querySelector("#sonuc").textContent = `${rota.join(" -> ")} (${rota.length - 1} adım)`;
}

hedef.onchange = goster;
kapali.onchange = goster;
goster();
</script>
</html>
```
<!-- deneme-sonu -->

**Doğru yaptınız mı?** Hedefi Laboratuvar, kapalı yolu A-L seçin. Ekranda `G -> D -> K -> L (3 adım)` yazmalı.

Bundan sonrası bu temelin üzerine eklenir: tıklanabilir harita için `js/uygulama.js`, yazılı soruları anlamak için `js/rehber.js` içindeki `soruyuCoz` fonksiyonuna bakın.

---

## 10. Haritaya yeni bir yer ekleyin

Projeyi kendi kampüsünüze uyarlamak için haritayı değiştirmeniz yeterli. Örnek olarak Giriş'e bağlı bir **Spor Salonu (S)** ekleyelim.

**`js/rehber.js` dosyasında dört değişiklik:**

1. `NOKTALAR` içine ekleyin:
   ```js
   S: { ad: "Spor Salonu", den: "Spor Salonu'ndan", e: "Spor Salonu'na" },
   ```
2. `BAGLANTILAR` listesine `"G-S"` ekleyin.
3. `KOKLER` içine ekleyin. Buradaki yazım küçük harfli ve Türkçe karaktersiz olmalı:
   ```js
   "spor salonu": "S",
   ```
4. `HARITADA_OLMAYANLAR` içinden `"spor salonu": "Spor salonu",` kaydını silin. Artık haritada var.

**`js/uygulama.js` dosyasında iki değişiklik:**

5. `KONUM` içine noktanın haritadaki yerini ekleyin (soldan ve üstten uzaklık):
   ```js
   S: [70, 80],
   ```
6. `ETIKET` içine adın nerede yazacağını ekleyin:
   ```js
   S: [0, -40, "middle"],
   ```

Sayfayı yenileyin. Yeni nokta haritada görünür, "spor salonuna nasıl giderim" sorusu da çalışır.

---

## 11. Testler

Test, kodun söz verdiğini yapıp yapmadığını denetleyen küçük programdır. Çalıştırmak için [Node.js](https://nodejs.org) 20 veya üzeri gerekir. Proje klasöründe terminal açıp şunu yazın:

```bash
node --test
```

| Test | Neyi garanti ediyor? |
|---|---|
| Kütüphane, D-K kapalı | Rota G → A → L → K |
| Laboratuvar, A-L kapalı | Rota G → D → K → L |
| Belirsiz hedef | Tahmin etmez, soru sorar |
| Kantin | Yol uydurmaz, Danışma'ya yönlendirir |
| Kapalı bağlantı | Her yol ve her nokta çifti için denenir, kapalı yol hiç kullanılmaz |
| Tüm çıkışlar kapalı | Yol kalmadığını söyler |
| Farklı yazımlar | Büyük harf ve Türkçe karaktersiz yazım da anlaşılır |

---

## 12. Sık karşılaşılan sorunlar

**Sayfa açılıyor ama harita yok.**
`index.html` tek başına yetmez. `css` ve `js` klasörleri onunla aynı yerde olmalı. Zip'in içinden açtıysanız önce ayıklayın.

**Rehber sorumu anlamadı.**
Yer adını açık yazın: `kütüphane`, `laboratuvar`, `öğrenci işleri` gibi. Rehber yalnızca haritadaki yerleri ve sık sorulan bazı harita dışı yerleri tanır.

**Siteyi internette yayımlamak istiyorum.**
Bu klasörün içindekileri ayrı bir GitHub deposuna yükleyin. Depoda **Settings > Pages** bölümünü açın, dal olarak `main` seçip kaydedin. GitHub birkaç dakika içinde size bir adres verir.
