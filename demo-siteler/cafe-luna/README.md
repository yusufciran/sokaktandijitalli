# Café Luna — Tamamen Kendi Kendine Yeten (Self-Contained) Statik Site

Bu sürüm, önceki statik sürümden farklı olarak **hiçbir dış dosyaya
bağımlı değildir**. Proje sadece 3 dosyadan oluşur:

```
cafe-luna/
├── index.html       Ana sayfa
├── menu.html         Menü sayfası
└── menu-item.html    Ürün detay sayfası
```

Her HTML dosyasının içinde:
- Tüm CSS (`<style>` bloğu olarak),
- Tüm JavaScript (nav, arama, filtre, form, render — `<script>` blokları
  olarak),
- Menü verisi (`window.MENU_ITEMS`) ve site ayarları (`window.SITE_CONFIG` —
  duyuru, iletişim, sosyal medya, harita)

doğrudan gömülüdür. Artık `css/`, `js/`, `data/` klasörleri yok; hiçbir
sayfa `fetch()` ile yerel bir dosya çekmiyor. Tek bağımlılık, internetten
yüklenen Google Fonts, Tailwind CDN ve Unsplash görselleri (bunlar zaten
dış URL'ler, herhangi bir sunucu yapılandırmasından etkilenmez).

## 🚀 Neden bu değişiklik yapıldı?

Önceki sürümde `css/base.css`, `js/main.js`, `data/site-config.json` gibi alt
klasörlerdeki dosyalar 404 veriyordu, çünkü barındırdığınız Flask
uygulaması muhtemelen sadece o klasördeki **tek bir dosyayı** (örn.
`index.html`) servis edecek şekilde ayarlı; alt klasörlerdeki dosyaları
ayrı bir route/static yapılandırması olmadan bulamıyor. `app.py` dosyanızı
şu an değiştiremediğiniz için, siteyi öyle bir hale getirdim ki hiçbir alt
klasöre ihtiyaç duymuyor — sadece bu 3 HTML dosyasını nereye koyarsanız
koyun (diğer demo siteleriniz gibi tek dosya/tek klasör mantığıyla),
sorunsuz çalışır.

## ✏️ İçeriği Nasıl Düzenlerim?

- **Menü ürünleri** → her üç HTML dosyasının `<head>` yakınındaki
  `<script>window.MENU_ITEMS = [ ... ];</script>` bloğunu düzenleyin.
  Bu blok üç dosyada da aynıdır — bir ürünü ekleyip/değiştirip/silerken
  **üçünü de** güncellemeniz gerekir.
- **Duyuru metni, iletişim bilgileri, sosyal medya, harita** → her üç
  dosyadaki `<script>window.SITE_CONFIG = { ... };</script>` bloğunu
  düzenleyin (aynı şekilde üçünde de tekrarlanıyor).
- **Görsel/stil değişiklikleri** → ilgili HTML dosyasının içindeki
  `<style>` bloğunu düzenleyin.

Demo/vitrin amaçlı bir site olduğu için bu tekrar (veri + kodun 3 dosyada
kopyalanması) bilinçli bir tercih — dış dosya bağımlılığı sıfıra indirildi.

## 📦 Yayınlama

Bu 3 HTML dosyasını, statik dosya servis eden herhangi bir yere
(demo klasörünüz, GitHub Pages, Netlify, Nginx/Apache, ya da mevcut
Flask kurulumunuz) hiçbir ek yapılandırma yapmadan koyabilirsiniz — çünkü
başka hiçbir dosyaya ihtiyaç duymuyor.
