# Eray · Portfolio

Kişisel portfolio sitem: çalışmalar, projeler ve sertifikalar. Tasarım bir gece galerisi havasında: saten dokulu canlı bir arka plan üzerinde projeler ve sertifikalardan oluşan bir el kart 3D yelpaze gibi açılıyor, kaydırdıkça katlanıp dökülüyor. Türkçe ve İngilizce dil desteği var.

Canlı adres: https://erayerdo.github.io

## İçeriği güncellemek

Bütün içerik `index.html` dosyasının sonundaki `<script>` bölümünde duruyor. Metinler iki dilli: `{tr:'...', en:'...'}`.

- `T`: arayüz metinleri (TR ve EN sözlükleri)
- `projects`: projeler (`id` adres adı, `t`, `d`, `tags`, `art` kapak deseni: spectrum/otp/ecg, `goal`, `how`, `result`, `tools`, isteğe bağlı `imgs` ve `u` GitHub linki). Detay paneli `#proje-<id>` adresiyle doğrudan açılır.
- `jobs`: deneyim listesi (yalnızca işler ve stajlar, yeniden eskiye)
- `certs`: sertifikalar (`f`: `assets/` içindeki `.jpg` önizleme ve `.pdf` dosyasının ortak adı)
- `info`, `skills`, `social`: kişisel bilgiler, beceriler, alt kısımdaki bağlantılar

Yeni bir sertifika için PDF'i ve ondan alınmış bir JPG önizlemeyi `assets/` klasörüne aynı adla koyup `certs` listesine bir satır eklemek yeterli.

## Yayın

`main` dalına yapılan her değişiklik GitHub Pages ile birkaç dakika içinde yayına çıkar. Derleme adımı yok.

`hairline-header.html`, Hakkımda bölümündeki etkileşimli ESP32 çizimidir ([@lucasmarkes/hairline](https://lucasmarkes.com/lab/hairline) motoruyla).
