# Görev 2: Tabela Tanıma Modelinin Analizi

**Hedef sınıf (tek grubu):** Laboratuvar (L)

## 1. Doğru ve yanlış tahminler

| Örnek | Gerçek | Tahmin | Güven | Sonuç |
|---|---|---|---|---|
| 1 | K | K | %93 | Doğru |
| 2 | L | K | %84 | **Yanlış** |
| 3 | O | O | %92 | Doğru |
| 4 | K | L | %55 | **Yanlış** |
| 5 | L | L | %95 | Doğru |
| 6 | O | K | %52 | **Yanlış** |

Doğru: 1, 3 ve 5. Yanlış: 2, 4 ve 6.

### Karışıklık matrisi

| Gerçek \ Tahmin | K | L | O |
|---|---|---|---|
| **K** | 1 | 1 | 0 |
| **L** | 1 | 1 | 0 |
| **O** | 1 | 0 | 1 |

## 2. Doğruluk oranı (Accuracy)

```text
Accuracy = Doğru tahmin sayısı / Toplam tahmin sayısı
         = 3 / 6
         = 0,50 = %50
```

Model tabelaların yarısını doğru tanımıştır. Bu oran, ziyaretçiyi tek başına yönlendirmek için yeterli değildir.

## 3. L sınıfı için Precision

Precision şu soruyu yanıtlar: *Model "bu tabela L" dediğinde ne kadar haklı?*

1. Modelin L dediği örnekler: Örnek 4 ve Örnek 5.
2. Örnek 5 gerçekten L'dir. **Doğru pozitif (TP) = 1**
3. Örnek 4 aslında K'dır. **Yanlış pozitif (FP) = 1**

```text
Precision(L) = TP / (TP + FP)
             = 1 / (1 + 1)
             = 0,50 = %50
```

Modelin "Laboratuvar" dediği iki tabeladan yalnızca biri gerçekten Laboratuvar tabelasıdır.

Örnek 2 bu hesaba girmez. Onun gerçek sınıfı L'dir ama model K demiştir; bu bir yanlış negatiftir (FN) ve Precision'ı değil Recall'u etkiler.

## 4. İnsan kontrolüne gönderilecek örnekler

Kural: güven %80 ve üzerindeyse otomatik kabul, değilse insan kontrolü.

| Örnek | Güven | Karar | Tahmin |
|---|---|---|---|
| 1 | %93 | Otomatik kabul | Doğru |
| 2 | %84 | Otomatik kabul | **Yanlış** |
| 3 | %92 | Otomatik kabul | Doğru |
| 4 | %55 | **İnsan kontrolü** | Yanlış |
| 5 | %95 | Otomatik kabul | Doğru |
| 6 | %52 | **İnsan kontrolü** | Yanlış |

**İnsan kontrolüne gidenler: Örnek 4 ve Örnek 6.** İkisi de gerçekten yanlış olduğu için kural burada işe yaramıştır. Otomatik kabul edilen 4 tahminin 3'ü doğrudur (%75). Buna karşılık Örnek 2'deki hata kontrolden kaçmıştır.

## 5. Yüksek güvenle yapılan yanlış tahmin

**Örnek 2:** Gerçek sınıf L, tahmin K, güven %84.

Güven eşiği aşıldığı için tahmin otomatik kabul edilir. Sonuçta Laboratuvar tabelası Kütüphane sanılır ve ziyaretçi yanlış yönlendirilir. Bu hata, düşük güvenli hatalardan daha tehlikelidir çünkü kimse kontrol etmez.

## 6. Yüksek güven neden her zaman doğru sonuç demek değildir?

Güven skoru, modelin kendi tahminine verdiği puandır; doğruluğun kanıtı değildir. Yanıltıcı olmasının başlıca nedenleri:

- **Eksik eğitim verisi:** Model az sayıda L tabelası gördüyse L'yi iyi öğrenemez, benzettiği K'ya yüksek puan verebilir.
- **Benzer görüntüler:** Tabelaların rengi, biçimi ve yazı tipi aynıysa model yanlış ayrıntıya bakabilir.
- **Farklı koşullar:** Gölge, eğik açı veya kir, eğitimde görülmeyen görüntüler oluşturur.
- **Kötü kalibrasyon:** Bir modelin %84 dediği tahminlerin gerçekten %84'ü doğru çıkmayabilir. Sinir ağları olduğundan emin görünebilir.
- **"Bilmiyorum" diyememe:** Model yalnızca bildiği sınıflardan birini seçer. Hiç tanımadığı bir tabelaya da yüksek puan verebilir.

Bu nedenle yalnızca eşiğe güvenmek yerine sonuç ziyaretçinin konumuyla karşılaştırılmalı ve otomatik kabul edilen tahminlerin bir kısmı düzenli olarak insan tarafından denetlenmelidir. Örnek 2'yi yakalamak için eşik %85'e çıkarılabilirdi, ancak altı örnek kesin bir eşik seçmek için çok azdır.
