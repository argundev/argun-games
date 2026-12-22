<div align="center">

[English](README.md) · **Türkçe**

</div>

<div align="center">

# Argun Games

**Tarayıcıda oynanan 100 mini oyun. İndirme yok, üyelik yok, hemen oyna.**

[games.argun.dev](https://games.argun.dev) · [argun.dev](https://argun.dev)

</div>

---

## Oyunlar

| Kategori | Oyun | Örnekler |
|---|---:|---|
| Arcade | 35 | Snake, Bricks, Flap |
| Bulmaca | 28 | Sudoku, Mines, Memory, Merge |
| Refleks | 21 | Aim, Whack, React, Hue |
| Masa | 16 | Tic-Tac-Toe, Four, Five, Boxes |

## Öne çıkanlar

- **Anında açılır:** Her oyun tek bir hafif HTML sayfası.
- **Mobil uyumlu:** Dokunmatik ve klavye kontrolleri.
- **Tutarlı tasarım:** Bütün oyunlar ortak bir görsel dil kullanır.

## Proje yapısı

```
index.html          Ana sayfa (katalogdan otomatik oluşur)
<oyun>/index.html   Her oyun kendi klasöründe
assets/             Ortak stiller, oyun motoru yardımcıları, catalog.js
```

Yeni oyun eklemek için klasörünü oluşturup `assets/catalog.js` dosyasına bir satır eklemek yeterli.

## Yerelde çalıştırma

```bash
python3 -m http.server 8080
```

## Yayın

Dockerfile ile `nginx` üzerinde statik olarak yayınlanır.

---

<div align="center">

Argun tarafından yapıldı · [argun.dev](https://argun.dev)

© Argun. Tüm hakları saklıdır.

</div>
