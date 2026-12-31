// Ekran: haritayı çizer, tıklamaları ve sohbeti yönetir. Kurallar rehber.js içindedir.

const KONUM = { G: [70, 220], D: [220, 80], A: [220, 360], O: [330, 220], K: [510, 80], L: [510, 360] };
const ETIKET = {
  G: [0, 52, "middle"], D: [0, -40, "middle"], A: [0, 52, "middle"],
  O: [38, 6, "start"], K: [0, -40, "middle"], L: [0, 52, "middle"],
};
const durum = { baslangic: "G", hedef: "L", kapali: new Set(["A-L"]) };

const $ = (secici) => document.querySelector(secici);
const harita = $("#harita");
const sohbet = $("#sohbet");

function svg(ad, ozellikler, ebeveyn) {
  const oge = document.createElementNS("http://www.w3.org/2000/svg", ad);
  for (const [k, v] of Object.entries(ozellikler)) oge.setAttribute(k, v);
  ebeveyn.append(oge);
  return oge;
}

function html(ad, sinif, metin) {
  const oge = document.createElement(ad);
  if (sinif) oge.className = sinif;
  if (metin) oge.textContent = metin;
  return oge;
}

function tiklanabilir(oge, etiket, islem) {
  oge.setAttribute("role", "button");
  oge.setAttribute("tabindex", "0");
  oge.setAttribute("aria-label", etiket);
  oge.addEventListener("click", islem);
  oge.addEventListener("keydown", (olay) => {
    if (olay.key === "Enter" || olay.key === " ") { olay.preventDefault(); islem(); }
  });
}

function rotaLevhasi(rota) {
  const levha = html("div", "levha");
  levha.setAttribute("aria-label", `Rota: ${rota.join(" -> ")}, toplam ${rota.length - 1} adım`);
  rota.forEach((kod, i) => {
    if (i) levha.append(html("span", "ok", "→"));
    levha.append(html("span", "harf", kod));
  });
  levha.append(html("span", "adim-sayisi", `${rota.length - 1} adım`));
  return levha;
}

const yolOgeleri = {};
const noktaOgeleri = {};
let rotaCizgisi;

function haritayiKur() {
  const yollar = svg("g", {}, harita);
  rotaCizgisi = svg("polyline", { class: "rota-cizgisi", points: "", pathLength: 1 }, harita);
  const isaretler = svg("g", {}, harita);

  for (const baglanti of BAGLANTILAR) {
    const [a, b] = baglanti.split("-");
    const [[x1, y1], [x2, y2]] = [KONUM[a], KONUM[b]];
    const grup = svg("g", { class: "yol" }, yollar);
    svg("line", { x1, y1, x2, y2, class: "yol-cizgi" }, grup);
    const carpi = svg("g", { class: "carpi", transform: `translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})` }, isaretler);
    svg("circle", { r: 13 }, carpi);
    svg("path", { d: "M-5-5 5 5M5-5-5 5" }, carpi);
    svg("line", { x1, y1, x2, y2, class: "yol-alan" }, grup);
    tiklanabilir(grup, "", () => {
      durum.kapali.has(baglanti) ? durum.kapali.delete(baglanti) : durum.kapali.add(baglanti);
      ciz();
    });
    yolOgeleri[baglanti] = { grup, carpi };
  }

  for (const [kod, [x, y]] of Object.entries(KONUM)) {
    const grup = svg("g", { class: "nokta", transform: `translate(${x} ${y})` }, harita);
    svg("rect", { x: -26, y: -26, width: 52, height: 52, rx: 8 }, grup);
    svg("text", { class: "nokta-harf", y: 10, "text-anchor": "middle" }, grup).textContent = kod;
    const [dx, dy, hiza] = ETIKET[kod];
    const etiket = svg("text", { class: "nokta-ad", x: dx, y: dy, "text-anchor": hiza }, grup);
    if (kod === "O") {
      svg("tspan", { x: dx, dy: -8 }, etiket).textContent = "Öğrenci";
      svg("tspan", { x: dx, dy: 20 }, etiket).textContent = "İşleri";
    } else etiket.textContent = NOKTALAR[kod].ad;
    tiklanabilir(grup, `Hedefi ${NOKTALAR[kod].ad} yap`, () => { durum.hedef = kod; ciz(); });
    noktaOgeleri[kod] = grup;
  }
}

function ciz() {
  const { baslangic, hedef, kapali } = durum;
  const rota = hedef ? rotaBul(baslangic, hedef, [...kapali]) : null;

  for (const [baglanti, { grup, carpi }] of Object.entries(yolOgeleri)) {
    const kapaliMi = kapali.has(baglanti);
    grup.classList.toggle("kapali", kapaliMi);
    carpi.classList.toggle("gorunur", kapaliMi);
    grup.setAttribute("aria-label", `${baglanti} bağlantısı ${kapaliMi ? "kapalı, açmak" : "açık, kapatmak"} için seçin`);
  }
  for (const [kod, grup] of Object.entries(noktaOgeleri)) {
    grup.classList.toggle("rotada", Boolean(rota && rota.includes(kod)));
    grup.classList.toggle("hedef", kod === hedef);
  }

  rotaCizgisi.setAttribute("points", rota ? rota.map((kod) => KONUM[kod].join(",")).join(" ") : "");
  rotaCizgisi.style.animation = "none";
  rotaCizgisi.getBoundingClientRect(); // animasyonu baştan başlatır
  rotaCizgisi.style.animation = "";

  $("#baslangic").value = baslangic;
  $("#hedef").value = hedef || "";
  $("#hepsini-ac").disabled = kapali.size === 0;

  const sonuc = $("#sonuc");
  sonuc.replaceChildren();
  if (!hedef) sonuc.append(html("p", "", "Rota için bir hedef seçin."));
  else if (!rota) sonuc.append(html("p", "", "Kapalı bağlantılar yüzünden açık bir yol yok. Haritadan bir bağlantıyı açın."));
  else if (rota.length === 1) sonuc.append(html("p", "", "Zaten bu noktadasınız."));
  else {
    const liste = html("ol");
    adimlar(rota).forEach((adim) => liste.append(html("li", "", adim)));
    sonuc.append(rotaLevhasi(rota), liste);
  }
}

function sor(soru) {
  const temiz = soru.trim();
  if (!temiz) return;
  const yanit = yanitla(temiz, { baslangic: durum.baslangic, kapali: [...durum.kapali] });

  sohbet.append(html("p", "mesaj ziyaretci", temiz));
  const balon = html("div", "mesaj rehber");
  balon.append(html("p", "", yanit.metin));
  if (yanit.rota) {
    balon.append(rotaLevhasi(yanit.rota));
    const liste = html("ol");
    adimlar(yanit.rota).forEach((adim) => liste.append(html("li", "", adim)));
    balon.append(liste);
  }
  if (yanit.not) balon.append(html("p", "not", yanit.not));
  if (yanit.secenekler) {
    const secenekler = html("div", "secenekler");
    for (const kod of yanit.secenekler) {
      const dugme = html("button", "secenek", NOKTALAR[kod].ad);
      dugme.type = "button";
      dugme.addEventListener("click", () => sor(NOKTALAR[kod].ad));
      secenekler.append(dugme);
    }
    balon.append(secenekler);
  }
  sohbet.append(balon);
  sohbet.scrollTop = sohbet.scrollHeight;

  durum.baslangic = yanit.baslangic;
  durum.kapali = new Set(yanit.kapali);
  durum.hedef = yanit.hedef;
  ciz();
}

for (const secim of ["#baslangic", "#hedef"]) {
  for (const [kod, { ad }] of Object.entries(NOKTALAR)) $(secim).append(new Option(`${ad} (${kod})`, kod));
}
$("#hedef").prepend(new Option("Seçilmedi", ""));
$("#baslangic").addEventListener("change", (olay) => { durum.baslangic = olay.target.value; ciz(); });
$("#hedef").addEventListener("change", (olay) => { durum.hedef = olay.target.value || null; ciz(); });
$("#hepsini-ac").addEventListener("click", () => { durum.kapali.clear(); ciz(); });
$("#soru-formu").addEventListener("submit", (olay) => {
  olay.preventDefault();
  sor($("#soru").value);
  $("#soru").value = "";
});
document.querySelectorAll("[data-soru]").forEach((dugme) =>
  dugme.addEventListener("click", () => {
    // Hazır sorular ödevdeki senaryolardır: her biri Giriş'ten ve temiz haritayla başlar.
    durum.baslangic = "G";
    durum.kapali.clear();
    sor(dugme.dataset.soru);
  }));

haritayiKur();
ciz();
