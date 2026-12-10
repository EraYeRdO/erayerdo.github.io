# Eray · Portfolio

Kişisel portfolio sitem: eğitim, deneyim, yetkinlikler, projeler ve sertifikalar. Türkçe ve İngilizce.

Canlı adres: https://erayerdo.github.io

Tasarım, Kedhareswer Naidu'nun MIT lisanslı **Marginalia Portfolio Template** şablonuna dayanıyor (React + GSAP). Şablon `app/src/marginalia.tsx` dosyasında; bu siteye deneyim ve sertifika sayfaları, TR/EN geçişi ve fotoğraf yeri eklendi.

## İçeriği güncellemek

Bütün içerik `app/src/content.ts` dosyasında, Türkçe (`tr`) ve İngilizce (`en`) olarak:

- `projects`: projeler; görselleri `LOOK` listesinde (`assets/projects/`)
- `jobs`: deneyim (yalnızca işler ve stajlar, yeniden eskiye)
- `CERTS`: sertifikalar (`assets/` içinde aynı adlı `.jpg` önizleme ve `.pdf`)
- `PORTRAIT`: fotoğraf yolu; boşken yerinde "fotoğraf" yazan bir çerçeve durur

## Derleme ve yayın

```
cd app
npm install
npm run build
```

`npm run build` siteyi derleyip deponun köküne `index.html` ve `static/` olarak yazar. Ardından `main` dalına gönderilen her değişiklik GitHub Pages ile yaklaşık bir dakikada yayına çıkar.
