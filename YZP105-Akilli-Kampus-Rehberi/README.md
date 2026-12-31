# YZP105 - Akıllı Kampüs Rehberi

## Çalışmanın amacı

Bu çalışmada, üniversite kampüsünde ziyaretçilere yol gösteren, yön tabelalarını tanıyan ve soruları yanıtlayan bir yapay zekâ asistanı incelenmiştir. Çalışma dört soruya yanıt arar:

1. Bir yol kapalıyken en kısa rota nasıl bulunur?
2. Tabela tanıyan bir modelin sonuçlarına ne kadar güvenilebilir?
3. Promptun yazılışı, yapay zekânın yanıtını nasıl değiştirir?
4. Böyle bir sistem nasıl daha güvenli hâle getirilir?

## Öğrenci bilgileri

| | |
|---|---|
| Ad Soyad | Nursena BALDIR |
| Öğrenci grubu | **Tek** (öğrenci numarasının son rakamı tek) |
| Hedef | Laboratuvar (L) |
| Kapalı bağlantı | A - L |

## Kullanılan yapay zekâ aracı

| Nerede | Araç |
|---|---|
| Prompt deneyleri (Görev 3) | [DOLDUR: örneğin ChatGPT, Gemini veya Claude] |
| Metinlerin ve ek uygulamanın hazırlanması | Claude |

## Kampüs haritası

```mermaid
graph LR
    G["G<br>Giriş"] --- D["D<br>Danışma"]
    G --- A["A<br>Asansör"]
    D --- K["K<br>Kütüphane"]
    D --- O["O<br>Öğrenci İşleri"]
    A -. "kapalı" .- L["L<br>Laboratuvar"]
    A --- O
    K --- L
```

Bağlantılar çift yönlüdür ve her biri 1 adımdır.

## Sonuçların özeti

| Konu | Sonuç |
|---|---|
| Tüm yollar açıkken en kısa rota | G -> A -> L (2 adım) |
| A - L kapalıyken en kısa rota | G -> D -> K -> L (3 adım) |
| Uygun algoritma | BFS |
| Tabela modelinin doğruluğu (Accuracy) | 3/6 = %50 |
| L sınıfı için Precision | 1/2 = %50 |
| İnsan kontrolüne gidenler | Örnek 4 ve Örnek 6 |
| Yüksek güvenli yanlış tahmin | Örnek 2 (%84) |
| En başarılı prompt | [DOLDUR: deneylerden sonra] |

## Dosyalar

| Dosya | İçerik |
|---|---|
| [rota_ve_kurallar.md](rota_ve_kurallar.md) | Görev 1: rotalar, BFS ve DFS, IF-THEN kuralları |
| [model_analizi.md](model_analizi.md) | Görev 2: Accuracy, Precision ve güven skoru analizi |
| [prompt_deneyleri.md](prompt_deneyleri.md) | Görev 3: promptlar, gerçek çıktılar ve karşılaştırma |
| [bireysel_degerlendirme.md](bireysel_degerlendirme.md) | Görev 4: soruların cevapları |
| [kanitlar/](kanitlar/) | Ekran görüntüleri |
| [ek_uygulama/](ek_uygulama/) | Ödevde zorunlu olmayan ek: etkileşimli kampüs haritası |
