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

## Program simgeleri

`assets/tools/` içindeki simgeler: LTspice, Proteus ve AutoCAD [Simple Icons](https://simpleicons.org) (CC0); MATLAB, Python ve Canva [Devicon](https://devicon.dev) (MIT); Word, Excel ve PowerPoint [vscode-icons](https://github.com/vscode-icons/vscode-icons) (MIT); Photoshop ve Premiere Pro [SVG Logos](https://github.com/gilbarbara/logos) (CC0). Altium Designer, Simulink, Simscape, EPLAN Electric P8, DIALux ve DIALux evo simgelerini Eray kendisi sağladı. Markalar sahiplerine aittir.
