# Görev 1: Rota ve Karar Kuralları

**Senaryo (tek grubu):** Başlangıç Giriş (G), hedef Laboratuvar (L), kapalı bağlantı A - L.

## 1. Tüm bağlantılar açıkken en kısa rota

Giriş'ten Laboratuvar'a, aynı noktadan iki kez geçmeden gidilebilecek dört rota vardır:

| Rota | Adım |
|---|---|
| **G -> A -> L** | **2** |
| G -> D -> K -> L | 3 |
| G -> D -> O -> A -> L | 4 |
| G -> A -> O -> D -> K -> L | 5 |

**En kısa rota: G -> A -> L, 2 adım.** G ile L arasında doğrudan bağlantı olmadığı için 1 adımlık rota mümkün değildir.

## 2. A - L kapalıyken en kısa rota

A - L kapanınca L'ye yalnızca K üzerinden ulaşılabilir. Geriye iki rota kalır:

| Rota | Adım |
|---|---|
| **G -> D -> K -> L** | **3** |
| G -> A -> O -> D -> K -> L | 5 |

**Alternatif en kısa rota: G -> D -> K -> L, 3 adım.**

![A-L kapalıyken Laboratuvar'a giden rota](ek_uygulama/docs/harita-laboratuvar.png)

## 3. Adım sayılarının karşılaştırılması

| Durum | Rota | Adım |
|---|---|---|
| Tüm yollar açık | G -> A -> L | 2 |
| A - L kapalı | G -> D -> K -> L | 3 |
| **Fark** | | **+1** |

## 4. BFS ve DFS karşılaştırması

**BFS (genişlik öncelikli arama)** önce 1 adım uzaktaki noktalara, sonra 2 adım uzaktakilere bakar. **DFS (derinlik öncelikli arama)** bir yolu seçer, gidebildiği yere kadar ilerler, tıkanırsa geri döner.

### BFS'nin çalışması (A - L kapalı)

| Sıra | Bakılan nokta | Yeni bulunanlar | Not |
|---|---|---|---|
| 1 | G | D, A | 1 adım uzaktakiler |
| 2 | D | K, O | 2 adım uzaktakiler |
| 3 | A | yok | L yolu kapalı, O zaten bulundu |
| 4 | K | **L** | Hedef bulundu, 3 adım |

### DFS'nin çalışması

DFS'nin bulduğu rota, komşulara hangi sırayla bakıldığına göre değişir:

| Durum | Önce D'ye bakarsa | Önce A'ya bakarsa | En kısa |
|---|---|---|---|
| Tüm yollar açık | G -> D -> K -> L (3 adım) | G -> A -> L (2 adım) | 2 |
| A - L kapalı | G -> D -> K -> L (3 adım) | G -> A -> O -> D -> K -> L (5 adım) | 3 |

BFS her iki sırayla da en kısa rotayı bulur.

*Not: "Önce D" sütununda komşulara ödevdeki bağlantı sırasıyla, "Önce A" sütununda alfabetik sırayla bakılmıştır.*

### Karşılaştırma

| Ölçüt | BFS | DFS |
|---|---|---|
| Arama biçimi | Katman katman | Bir yolun sonuna kadar |
| Kullandığı yapı | Kuyruk | Yığın |
| Bağlantılar eşit maliyetliyken en kısa yol garantisi | Var | Yok |
| Bellek | Genelde daha fazla | Genelde daha az |

**Sonuç: Bu problem için BFS daha uygundur.** Her bağlantı 1 adım olduğundan BFS'nin hedefe ilk ulaştığı rota en kısa rotadır. DFS bir rota bulur, ancak bunun en kısa olduğunu garanti etmez; A - L kapalıyken ziyaretçiye 3 yerine 5 adım yürütebilir. BFS'nin fazla bellek kullanması altı noktalı bir haritada önemsizdir.

## 5. IF-THEN karar kuralları

**Kural 1: Bağlantı kapalıysa**

```text
IF   rotadaki bir bağlantı kapalıysa
THEN o bağlantıyı haritadan çıkar, kalan bağlantılarla en kısa rotayı yeniden hesapla
     ve kullanıcıya yolun neden değiştiğini bildir.
```

**Kural 2: Hedef belirtilmemişse**

```text
IF   kullanıcı hedefini belirtmemişse
THEN rota üretme, "Nereye gitmek istiyorsunuz?" diye sor
     ve haritadaki noktaları seçenek olarak sun.
```

## 6. Kuralların bu senaryoda çalışması

**Kural 1.** Ziyaretçi "Girişten Laboratuvar'a gitmek istiyorum" der.

1. Sistem en kısa rotayı bulur: G -> A -> L.
2. Rotadaki A - L bağlantısının kapalı olduğunu görür. IF koşulu sağlanır.
3. A - L'yi çıkarıp yeniden arar.
4. Yanıt: "A - L kapalı olduğu için G -> D -> K -> L rotasını izleyin. Toplam 3 adım."

**Kural 2.** Ziyaretçi "Bir yere gitmem gerekiyor ama nereye gideceğimi tam bilmiyorum" der.

1. Cümlede haritadaki noktalardan hiçbiri geçmez. IF koşulu sağlanır.
2. Sistem rota üretmez ve sorar: "Nereye gitmek istiyorsunuz? Danışma, Asansör, Kütüphane, Laboratuvar veya Öğrenci İşleri?"
3. Ziyaretçi "Laboratuvar" derse Kural 1 devreye girer ve 3 adımlık rota verilir.

```mermaid
flowchart TD
    S["Kullanıcı isteği"] --> H{"Hedef belli mi?"}
    H -- Hayır --> Q["Kural 2: hedefi sor"]
    Q --> S
    H -- Evet --> R["En kısa rotayı bul"]
    R --> Y{"Rotada kapalı<br>bağlantı var mı?"}
    Y -- Evet --> X["Kural 1: bağlantıyı çıkar"]
    X --> R
    Y -- Hayır --> V["Rotayı ve adım sayısını ver"]
```
