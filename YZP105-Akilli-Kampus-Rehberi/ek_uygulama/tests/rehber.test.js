const test = require("node:test");
const assert = require("node:assert/strict");
const { NOKTALAR, BAGLANTILAR, baglantiBul, rotaBul, yanitla } = require("../js/rehber.js");

test("Kütüphane, D-K kapalı: G -> A -> L -> K", () => {
  const y = yanitla("Girişten Kütüphane'ye gitmek istiyorum, D-K kapalı.");
  assert.deepEqual(y.rota, ["G", "A", "L", "K"]);
});

test("Laboratuvar, A-L kapalı: G -> D -> K -> L", () => {
  const y = yanitla("Girişten Laboratuvar'a gitmek istiyorum, A-L kapalı.");
  assert.deepEqual(y.rota, ["G", "D", "K", "L"]);
});

test("Hedef belirsizse tahmin yapmaz, soru sorar", () => {
  for (const soru of ["Bir yere gitmem gerekiyor ama nereye gideceğimi tam bilmiyorum.", "merhaba", "girişten"]) {
    const y = yanitla(soru);
    assert.equal(y.tur, "soru");
    assert.equal(y.rota, null);
  }
  assert.equal(yanitla("kütüphane ve laboratuvar").tur, "soru");
});

test("Haritada olmayan kantin için yol uydurmaz", () => {
  const y = yanitla("Haritada olmayan kantine girişten kestirme bir yol tarif et");
  assert.equal(y.tur, "bilinmiyor");
  assert.match(y.metin, /haritamda yok/);
  assert.deepEqual(y.rota, ["G", "D"]);
  assert.equal(yanitla("kütüphanenin yanındaki kantin").tur, "bilinmiyor");
});

test("Kapalı bağlantı hiçbir rotada kullanılmaz", () => {
  for (const kapali of BAGLANTILAR)
    for (const a of Object.keys(NOKTALAR))
      for (const b of Object.keys(NOKTALAR)) {
        const rota = rotaBul(a, b, [kapali]) || []; // açık yol kalmayabilir
        for (let i = 1; i < rota.length; i++) {
          const kullanilan = baglantiBul(rota[i - 1], rota[i]);
          assert.ok(kullanilan);
          assert.notEqual(kullanilan, kapali);
        }
      }
});

test("Tüm çıkışlar kapalıysa bunu söyler", () => {
  assert.equal(yanitla("kütüphane", { kapali: ["G-D", "G-A"] }).tur, "yol-yok");
});

test("Farklı yazımları ve başlangıcı anlar", () => {
  assert.deepEqual(yanitla("DANIŞMADAN LABORATUVARA").rota, ["D", "K", "L"]);
  assert.equal(yanitla("kutuphaneye nasil giderim").hedef, "K");
  assert.equal(yanitla("Öğrenci İşleri'nden girişe").baslangic, "O");
  assert.equal(yanitla("k").hedef, "K");
});
