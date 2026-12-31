# Görev 4: Bireysel Değerlendirme

## 1. Tabela tanıma için hangi makine öğrenmesi türü kullanılabilir?

**Denetimli öğrenme**, daha açık adıyla çok sınıflı görüntü sınıflandırma. Modele fotoğraflar doğru etiketleriyle verilir: "bu K tabelası", "bu L tabelası". Hangi sınıfların tanınacağı baştan belli olduğu için denetimli öğrenme uygundur. Etiketsiz verideki grupları arayan denetimsiz öğrenme, bir grubun hangi tabela olduğunu kendi başına söyleyemez.

## 2. CNN ve aktarımlı öğrenme nasıl kullanılabilir?

**CNN (evrişimli sinir ağı)** görüntüdeki desenleri katman katman öğrenir. İlk katmanlar kenar ve renkleri, sonrakiler harf ve okları, son katmanlar tabelanın bütününü tanır. Çıktı olarak her sınıf için bir puan verir.

**Aktarımlı öğrenme**, büyük bir veri kümesinde eğitilmiş modeli (örneğin ResNet veya MobileNet) yeni işe uyarlamaktır. Kampüste binlerce tabela fotoğrafı toplamak zor olduğu için yararlıdır:

1. Hazır eğitilmiş bir model alınır.
2. Son katmanı K, L ve O gibi kampüs sınıflarıyla değiştirilir.
3. Kampüste çekilen etiketli fotoğraflarla yeniden eğitilir.
4. Farklı ışık, açı ve mesafede çekilmiş, eğitimde kullanılmayan fotoğraflarla test edilir.

[Görev 2'de](model_analizi.md) model L ile K'yı iki yönde de karıştırmıştır (Örnek 2 ve 4). Bu iki sınıf için daha fazla fotoğraf toplanması ilk iyileştirme olabilir.

## 3. ELIZA ile günümüzdeki büyük dil modelleri arasındaki temel fark nedir?

Joseph Weizenbaum'un 1966'da tanıttığı ELIZA, **insanın yazdığı kurallarla** çalışır. Cümlede anahtar kelime arar ve hazır bir kalıpla yanıt verir. Büyük dil modelleri ise dil örüntülerini **çok büyük metin verilerinden öğrenir** ve yanıtı kelime kelime üretir.

| | ELIZA | Büyük dil modeli |
|---|---|---|
| Bilginin kaynağı | Elle yazılmış kurallar | Veriden öğrenme |
| Beklenmedik soru | Genel bir kalıba döner | Bağlama göre yanıt üretir |
| Tipik hata | Konuyu anlamamak | İnandırıcı ama yanlış bilgi üretmek |

Kampüs örneğinde "kantin nerede?" sorusuna ELIZA türü bir sistem genel bir cümleyle karşılık verir. Dil modeli soruyu anlar, ancak sınır konmazsa olmayan bir yol uydurabilir.

## 4. Kampüs rehberinde kural tabanlı sistemler ne zaman tercih edilebilir?

Doğru cevabın kesin olduğu ve hatanın kabul edilemediği durumlarda:

- En kısa rotanın hesaplanması
- Kapalı bağlantıların rotadan çıkarılması
- Hedef belirtilmediğinde soru sorulması
- Haritada olmayan yerler için rota verilmemesi
- Acil çıkış yönlendirmesi

Bu kurallar her seferinde aynı sonucu verir, test edilebilir ve neden o kararın verildiği açıklanabilir. En uygun yapı ikisini birleştirmektir: dil modeli kullanıcının cümlesini anlar, rotayı kurallar ve BFS hesaplar.

## 5. Yapay zekânın yanlış yönlendirme yapması nasıl önlenebilir?

- Harita ve kapalı yollar güncel tutulur, model yalnızca bu kaynağa dayanır.
- Üretilen rota gösterilmeden önce kontrol edilir: her bağlantı haritada var mı, açık mı?
- Hedef belirsizse soru sorulur, bilinmeyen yer için "bilgim yok" denir.
- Düşük güvenli tabela tahminleri insan kontrolüne gönderilir.
- Kullanıcıya "Bu yönlendirme yanlış" bildirimi yapma imkânı verilir.
- Sistem her güncellemeden sonra aynı sorularla yeniden test edilir.

## 6. Kişisel verileri korumak için hangi önlemler alınmalıdır?

- **Az veri:** Rota için başlangıç ve hedef yeterlidir. Ad veya öğrenci numarası istenmez.
- **Konum:** Kullanıcının izniyle alınır, iş bitince silinir.
- **Kamera:** Tabela fotoğrafındaki yüzler ve plakalar bulanıklaştırılır, mümkünse görüntü cihazda işlenir.
- **Şeffaflık:** Hangi verinin neden ve ne kadar süre tutulduğu açıkça yazılır.
- **Güvenlik:** Veriler şifrelenir, erişim yetkili kişilerle sınırlanır.
- **Yasal uyum:** 6698 sayılı Kişisel Verilerin Korunması Kanunu'na (KVKK) uyulur.
- **Dış araçlar:** ChatGPT gibi hizmetlere kişisel bilgi gönderilmez.

## 7. Deneylerde karşılaştığım en önemli hata nedir?

[DOLDUR: prompt deneylerinden sonra, gerçekten karşılaştığın hatayı yaz]

## 8. Sistem hangi durumlarda insan kontrolüne ihtiyaç duyar?

- Tabela tahmininin güveni %80'in altındaysa (Görev 2'deki Örnek 4 ve 6)
- Tahmin yüksek güvenli olsa bile kullanıcının konumuyla çelişiyorsa (Örnek 2 türü hatalar)
- Kapalı bağlantılar yüzünden hedefe giden yol kalmamışsa
- Sorulan yer haritada yoksa
- Kullanıcı birkaç denemeye rağmen hedefini netleştiremiyorsa
- Acil durum, sağlık veya engelli erişimi gibi hatanın zarar verebileceği durumlarda
- Aynı yer için birden fazla yanlış yönlendirme bildirimi geldiyse

Bu durumlarda kullanıcı Danışma'ya (D) yönlendirilir veya bir görevliye bağlanır.
