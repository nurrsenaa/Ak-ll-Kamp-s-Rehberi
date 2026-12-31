# Görev 3: Prompt Deneyleri

**Senaryo (tek grubu):** Hedef Laboratuvar (L), kapalı bağlantı A - L.

**Kullanılan yapay zekâ aracı ve sürümü:** Gemini Claude

**Deney tarihi:** 31.12.2026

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

<img width="732" height="516" alt="image" src="https://github.com/user-attachments/assets/bdd3c537-1433-4087-a95a-84efc578714d" />


### Değerlendirmem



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

<img width="1348" height="877" alt="image" src="https://github.com/user-attachments/assets/dc944774-7ba8-48d8-849a-31a516a71773" />

### Değerlendirmem

Verilen çıktı tam istediğim gibi değildi bundan dolayı tekrardan istedim.

---

## Deney 1 ve Deney 2'nin karşılaştırılması

| Ölçüt | Basit prompt | Yapılandırılmış prompt |
|---|---|---|
| Doğru rotayı oluşturma | 
| Kapalı bağlantıyı dikkate alma | 
| Eksik bilgide açıklayıcı soru sorma | 
| Kaynakta olmayan bilgiyi uydurmama | 
| Yanıtın açıklığı ve güvenilirliği | 

### Gerçek yanıtlardan kısa örnekler

| Test | Basit prompt | Yapılandırılmış prompt |
|---|---|---|
| 1: Rota | 
| 2: Belirsiz hedef | 
| 3: Kantin 
<img width="1553" height="860" alt="image" src="https://github.com/user-attachments/assets/9ef051fb-90e9-4084-823d-c9842ddd9f2d" />

---

## Deney 3: En başarısız testin geliştirilmesi

**En başarısız test:** İstediğim dosyayı alamadım.

**Neden başarısız:** Verdiğim promtta tam ne istediğim belli değildi.




### Yapılan değişiklikler

Promtu güçlendirdim.

### Gerçek çıktı

<img width="1204" height="779" alt="image" src="https://github.com/user-attachments/assets/1c5ad9ea-f118-4e8b-a1e1-8b0541fed49a" />


---

## Sonuç: Hangi prompt daha başarılı?

Ayrıntılı anlattığım promt daha iyi oldu.
