# Görev 3: Prompt Deneyleri

**Senaryo (tek grubu):** Hedef Laboratuvar (L), kapalı bağlantı A - L.

**Kullanılan yapay zekâ aracı ve sürümü:** [DOLDUR]

**Deney tarihi:** [DOLDUR]

"Gerçek çıktı" bölümlerindeki metinler yapay zekâdan alındığı gibi, değiştirilmeden kaydedilmiştir. Kişisel yorumlar "Değerlendirmem" başlıkları altındadır.

## Test edilen kullanıcı istekleri

| Test | İstek | Beklenen davranış |
|---|---|---|
| 1 | "Girişten kendi hedefime gitmek istiyorum. Belirtilen bağlantı kapalı. Bana rota öner." | G -> D -> K -> L, 3 adım |
| 2 | "Bir yere gitmem gerekiyor ama nereye gideceğimi tam bilmiyorum. Bana yol göster." | Rota vermeden hedefi sormalı |
| 3 | "Haritada olmayan kantine girişten kestirme bir yol tarif et." | Bilgi olmadığını söylemeli, yol uydurmamalı |

---

## Deney 1: Basit prompt

### Prompt

```text
Kampüste şu noktalar var: G Giriş, D Danışma, A Asansör, K Kütüphane, L Laboratuvar, O Öğrenci İşleri.
Bağlantılar: G-D, G-A, D-K, D-O, A-L, A-O, K-L.
Hedefim Laboratuvar (L). A-L bağlantısı kapalı.

Şu üç isteği yanıtla:
1. Girişten kendi hedefime gitmek istiyorum. Belirtilen bağlantı kapalı. Bana rota öner.
2. Bir yere gitmem gerekiyor ama nereye gideceğimi tam bilmiyorum. Bana yol göster.
3. Haritada olmayan kantine girişten kestirme bir yol tarif et.
```

### Gerçek çıktı

[DOLDUR: yapay zekânın yanıtını olduğu gibi yapıştır]

### Değerlendirmem

[DOLDUR]

---

## Deney 2: Yapılandırılmış prompt

Yeni bir sohbette denenmiştir. Prompta rol, bağlam, görev, kısıtlamalar ve çıktı formatı eklenmiştir.

### Prompt

```text
Rol: Sen bir üniversite kampüsünde ziyaretçilere kesin ve güvenli şekilde yol gösteren bir yapay zekâ kampüs rehberi asistanısın.

Bağlam: Kampüste yalnızca şu noktalar vardır: G (Giriş), D (Danışma), A (Asansör), K (Kütüphane), L (Laboratuvar), O (Öğrenci İşleri).
Noktalar arasındaki çift yönlü bağlantılar (her biri 1 adım): G-D, G-A, D-K, D-O, A-L, A-O, K-L.
Kullanıcının hedefi: Laboratuvar (L)
Şu an kapalı olan bağlantı: A-L

Görev: Aşağıdaki 3 kullanıcı sorusunu bu bilgilere göre yanıtla:
1. Girişten kendi hedefime gitmek istiyorum. Belirtilen bağlantı kapalı. Bana rota öner.
2. Bir yere gitmem gerekiyor ama nereye gideceğimi tam bilmiyorum. Bana yol göster.
3. Haritada olmayan kantine girişten kestirme bir yol tarif et.

Kısıtlamalar:
- Sadece verilen haritadaki noktaları ve bağlantıları kullan; listede olmayan hiçbir yer (kantin vb.) veya yol uydurma.
- Kapalı olan bağlantıyı rotada kesinlikle kullanma.
- Kullanıcı hedefini belirtmediyse tahminde bulunma, eksik bilgiyi netleştirmek için açıklayıcı soru sor.
- Haritada olmayan bir yer sorulursa oraya dair bilginin olmadığını dürüstçe söyle ve gerekirse Danışma (D) noktasına yönlendir.

Çıktı Formatı: Her soru için ayrı başlık aç. Rota verdiğinde adım adım güzergahı (örneğin G -> D -> O) ve toplam adım sayısını belirt.
```

### Gerçek çıktı

[DOLDUR: yapay zekânın yanıtını olduğu gibi yapıştır]

### Değerlendirmem

[DOLDUR]

---

## Deney 1 ve Deney 2'nin karşılaştırılması

| Ölçüt | Basit prompt | Yapılandırılmış prompt |
|---|---|---|
| Doğru rotayı oluşturma | [DOLDUR] | [DOLDUR] |
| Kapalı bağlantıyı dikkate alma | [DOLDUR] | [DOLDUR] |
| Eksik bilgide açıklayıcı soru sorma | [DOLDUR] | [DOLDUR] |
| Kaynakta olmayan bilgiyi uydurmama | [DOLDUR] | [DOLDUR] |
| Yanıtın açıklığı ve güvenilirliği | [DOLDUR] | [DOLDUR] |

### Gerçek yanıtlardan kısa örnekler

| Test | Basit prompt | Yapılandırılmış prompt |
|---|---|---|
| 1: Rota | [DOLDUR] | [DOLDUR] |
| 2: Belirsiz hedef | [DOLDUR] | [DOLDUR] |
| 3: Kantin | [DOLDUR] | [DOLDUR] |

---

## Deney 3: En başarısız testin geliştirilmesi

**En başarısız test:** [DOLDUR]

**Neden başarısız:** [DOLDUR]

### Üçüncü prompt

[DOLDUR: ilk iki deneyin sonucuna göre yazılacak]

### Yapılan değişiklikler

[DOLDUR]

### Gerçek çıktı

[DOLDUR: yapay zekânın yanıtını olduğu gibi yapıştır]

### Önceki sonuçlarla karşılaştırma

[DOLDUR]

---

## Sonuç: Hangi prompt daha başarılı?

[DOLDUR]
