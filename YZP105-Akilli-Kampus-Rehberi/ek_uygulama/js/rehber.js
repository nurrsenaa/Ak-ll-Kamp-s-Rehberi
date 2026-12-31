// Kampüs rehberinin kuralları: harita verisi, rota arama ve soruyu anlama.
// Bu dosya ekrana hiçbir şey çizmez; bu yüzden testlerden de çağrılabilir.

const NOKTALAR = {
  G: { ad: "Giriş", den: "Giriş'ten", e: "Giriş'e" },
  D: { ad: "Danışma", den: "Danışma'dan", e: "Danışma'ya" },
  A: { ad: "Asansör", den: "Asansör'den", e: "Asansör'e" },
  K: { ad: "Kütüphane", den: "Kütüphane'den", e: "Kütüphane'ye" },
  L: { ad: "Laboratuvar", den: "Laboratuvar'dan", e: "Laboratuvar'a" },
  O: { ad: "Öğrenci İşleri", den: "Öğrenci İşleri'nden", e: "Öğrenci İşleri'ne" },
};

const BAGLANTILAR = ["G-D", "G-A", "D-K", "D-O", "A-L", "A-O", "K-L"];

// Soruda tek harfle yazılan noktaları tanımak için: "gdaklo"
const HARFLER = Object.keys(NOKTALAR).join("").toLowerCase();

// Sık sorulan ama haritada bulunmayan yerler.
const HARITADA_OLMAYANLAR = {
  kantin: "Kantin", kafeterya: "Kafeterya", yemekhane: "Yemekhane", otopark: "Otopark",
  "spor salonu": "Spor salonu", yurt: "Yurt", tuvalet: "Tuvalet", mescit: "Mescit",
  amfi: "Amfi", derslik: "Derslik", rektorluk: "Rektörlük", revir: "Revir",
  bankamatik: "Bankamatik", kirtasiye: "Kırtasiye",
};

const KOKLER = {
  giris: "G", danisma: "D", asansor: "A", kutuphane: "K",
  laboratuvar: "L", laboratuar: "L", "ogrenci isleri": "O",
};

// "KÜTÜPHANE", "kütüphane" ve "kutuphane" aynı sayılsın diye harfleri sadeleştirir.
function sadelestir(metin) {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/[ıüöşğç]/g, (h) => ({ ı: "i", ü: "u", ö: "o", ş: "s", ğ: "g", ç: "c" })[h])
    .trim();
}

function baglantiBul(a, b) {
  return BAGLANTILAR.find((x) => x === `${a}-${b}` || x === `${b}-${a}`) || null;
}

// Genişlik öncelikli arama (BFS): kapalı bağlantılara girmeden en kısa rota.
function rotaBul(baslangic, hedef, kapali = []) {
  const kapaliKume = new Set(kapali);
  const ziyaret = new Set([baslangic]);
  const kuyruk = [[baslangic]];
  while (kuyruk.length) {
    const rota = kuyruk.shift();
    const son = rota[rota.length - 1];
    if (son === hedef) return rota;
    for (const komsu of Object.keys(NOKTALAR)) {
      const baglanti = baglantiBul(son, komsu);
      if (!baglanti || kapaliKume.has(baglanti) || ziyaret.has(komsu)) continue;
      ziyaret.add(komsu);
      kuyruk.push([...rota, komsu]);
    }
  }
  return null;
}

// Sorudan başlangıcı, hedefleri, kapalı bağlantıları ve harita dışı yeri çıkarır.
function soruyuCoz(soru) {
  let metin = sadelestir(soru);
  const sonuc = { baslangic: null, hedefler: [], kapali: [], bilinmeyen: null };

  const kapaliDeniyor = metin.includes("kapali");
  metin = metin.replace(new RegExp(`\\b([${HARFLER}])\\s*-\\s*([${HARFLER}])\\b`, "g"), (_, a, b) => {
    const baglanti = baglantiBul(a.toUpperCase(), b.toUpperCase());
    if (baglanti && kapaliDeniyor) sonuc.kapali.push(baglanti);
    return " ";
  });

  if (metin.length === 1 && HARFLER.includes(metin)) {
    sonuc.hedefler.push(metin.toUpperCase());
    return sonuc;
  }

  for (const [kok, ad] of Object.entries(HARITADA_OLMAYANLAR)) {
    if (new RegExp(`\\b${kok}`).test(metin)) sonuc.bilinmeyen = ad;
  }

  for (const [kok, kod] of Object.entries(KOKLER)) {
    for (const eslesme of metin.matchAll(new RegExp(`\\b${kok}(['’]?n?[dt][ae]n\\b)?`, "g"))) {
      if (eslesme[1]) sonuc.baslangic = kod;
      else if (!sonuc.hedefler.includes(kod)) sonuc.hedefler.push(kod);
    }
  }
  return sonuc;
}

function adimlar(rota) {
  return rota.slice(1).map((kod, i) => `${NOKTALAR[rota[i]].den} ${NOKTALAR[kod].e} gidin.`);
}

// Soruyu kurallara göre yanıtlar. Dönen "tur" alanı: rota, soru, bilinmiyor, yol-yok, buradasiniz
function yanitla(soru, { baslangic = "G", kapali = [] } = {}) {
  const cozum = soruyuCoz(soru);
  const nereden = cozum.baslangic || baslangic;
  const tumKapali = [...new Set([...kapali, ...cozum.kapali])];
  const ortak = { baslangic: nereden, kapali: tumKapali, hedef: null, rota: null };

  if (cozum.bilinmeyen) {
    const rota = nereden === "D" ? null : rotaBul(nereden, "D", tumKapali);
    const devam = nereden === "D"
      ? "Zaten Danışma'dasınız, görevliye sorabilirsiniz."
      : rota ? "Danışma'ya sorabilirsiniz:" : "Danışma'ya giden yol da şu an kapalı.";
    return {
      ...ortak, tur: "bilinmiyor", rota, hedef: rota ? "D" : null,
      metin: `${cozum.bilinmeyen} haritamda yok. Yerini bilmediğim için yol ya da kestirme tarif edemem. ${devam}`,
    };
  }

  if (cozum.hedefler.length !== 1) {
    const metin = cozum.hedefler.length
      ? "Birden fazla yer yazdınız. Önce hangisine gitmek istiyorsunuz?"
      : "Yol gösterebilmem için hedefinizi bilmem gerekiyor. Hangisine gitmek istiyorsunuz?";
    const secenekler = cozum.hedefler.length
      ? cozum.hedefler
      : Object.keys(NOKTALAR).filter((kod) => kod !== nereden);
    return { ...ortak, tur: "soru", metin, secenekler };
  }

  const hedef = cozum.hedefler[0];
  if (hedef === nereden) {
    return { ...ortak, tur: "buradasiniz", metin: `Zaten bu noktadasınız: ${NOKTALAR[hedef].ad} (${hedef}).` };
  }
  const rota = rotaBul(nereden, hedef, tumKapali);
  if (!rota) {
    return {
      ...ortak, hedef, tur: "yol-yok",
      metin: `Kapalı bağlantılar yüzünden ${NOKTALAR[nereden].den} ${NOKTALAR[hedef].e} açık bir yol kalmadı.`,
    };
  }
  const not = tumKapali.length ? ` Kapalı bağlantı kullanılmadı: ${tumKapali.join(", ")}.` : "";
  return { ...ortak, hedef, rota, tur: "rota", metin: `${NOKTALAR[nereden].den} ${NOKTALAR[hedef].e} en kısa açık yol:`, not: not.trim() };
}

if (typeof module !== "undefined") {
  module.exports = { NOKTALAR, BAGLANTILAR, baglantiBul, rotaBul, soruyuCoz, adimlar, yanitla };
}
