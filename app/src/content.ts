// Sitenin bütün içeriği burada, Türkçe ve İngilizce. Yeni proje, sertifika ya da iş eklemek için yalnızca bu dosyayı düzenleyin.
import type { MgnProject, MgnJob, MgnCert, MgnTool, MgnFact, MgnLink, MgnEducation, MgnLanguage, MgnLabels } from "./marginalia"

export type Lang = "tr" | "en"
const A = "/assets/"
const P = "/assets/projects/"
const CV = "/assets/Osman-Eray-Erdogan-CV.pdf"

// Fotoğraf hazır olunca assets/ klasörüne koyup yolunu buraya yazın, örneğin "/assets/eray.jpg".
export const PORTRAIT = "/assets/eray.jpg"

const ICON = {
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  cv: "M6 2h8l6 6v14H6V2zm7 1.5V9h5.5L13 3.5zM11 11v5.17l-2.09-2.08L7.5 15.5 12 20l4.5-4.5-1.41-1.41L13 16.17V11h-2z",
}

const tr = {
  role: "Elektrik-elektronik mühendisi",
  docLabel: "Özgeçmiş",
  traits: ["yapay zekâ", "~star", "otonom sistemler", "evren", "~sine", "uzay", "~transistor", "simülasyon", "~neural", "algoritmalar", "~dragon", "sinyal işleme", "~saturn", "elektronik tasarım"],
  greeting: "Merhaba.",
  bio: "Ben Eray. Bir şeylerin nasıl çalıştığını merak ederek başlayan yolculuğum beni *mühendisliğe* getirdi. Şimdi makineleri, zekâyı, insanları ve içinde yaşadığımız evreni anlamaya çalışıyorum. Farklı disiplinler arasındaki bağlantıları keşfetmekten, yeni fikirler üzerine düşünmekten ve öğrendiklerimi somut bir şeylere dönüştürmekten keyif alıyorum.\n\nBu site ise bütün bu merakın, ürettiklerimin ve henüz cevabını bulamadığım soruların [dijital bir yansıması].",
  education: [
    { title: "Marmara Üniversitesi", place: "Elektrik-Elektronik Mühendisliği, Teknoloji Fakültesi", period: "2022\u00a0–\u00a02027", circled: true },
    { title: "Fen Bilimleri Anadolu Lisesi", place: "Okul birincisi olarak mezuniyet", period: "2018\u00a0–\u00a02022" },
    { title: "18 Eylül Ortaokulu", place: "Okul birincisi olarak mezuniyet", period: "2015\u00a0–\u00a02018" },
  ] as MgnEducation[],
  cvNote: "CV'mi indir (PDF)",
  languages: [
    { name: "Türkçe", level: "ana dil", value: 1 },
    { name: "İngilizce", level: "C1", value: 0.84 },
    { name: "Fransızca", level: "A1", value: 0.17 },
  ] as MgnLanguage[],
  toolNote: "",
  skillsIntro: "",
  skills: ["ESP32", "Mikrodenetleyici programlama", "Seri / UART haberleşme", "Python, Tkinter", "Altium Designer", "PCB ve devre tasarımı", "Güç elektroniği testleri", "LTSpice, Proteus", "MATLAB, Simulink", "PSD kestirimi", "LMS uyarlamalı filtreleme", "EKG sinyal modelleme", "LLM, açıklanabilir yapay zekâ", "AutoCAD, EPLAN Electric P8, DIALux evo"],
  projectsNote: "ayrıntılar için bir projeye dokunun",
  factsNote: "CV'nin dışında",
  facts: [
    { doodle: "dumbbell", text: "2025'ten beri aktif olarak spor yapıyorum" },
    { doodle: "music", text: "7 yaşımdan beri piyano çalıyorum" },
    { doodle: "sail", text: "Yaklaşık 2 yıl yelken eğitimi aldım" },
    { doodle: "rocket", text: "Hayallerimden biri, ileride astronot olmak" },
  ] as MgnFact[],
  thanks: "Teşekkürler",
  letter: "Siteme göz attığınız için teşekkür ederim.\n\nProjelerim ya da deneyimim hakkında bir sorunuz olursa e-postayla yazabilirsiniz.",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/osmanerayy", icon: ICON.linkedin },
    { label: "GitHub", href: "https://github.com/EraYeRdO", icon: ICON.github },
    { label: "CV (PDF)", href: CV, icon: ICON.cv, download: true },
  ] as MgnLink[],
  labels: {
    scroll: "kaydırın", education: "Eğitim", scan: "okutun", openCv: "CV'mi aç", languages: "Diller", skills: "Yetkinlikler",
    more: "tam liste CV'mde", projects: "Projeler.", openCase: "Projeyi aç:", challenge: "amaç:", caseLink: "kodu GitHub'da incele",
    formTitle: "ya da buradan yazın:", formName: "Adınız (isteğe bağlı)", formMail: "E-posta adresiniz", formMsg: "Mesajınız…", formSend: "Gönder", formErr: "Lütfen önce bir mesaj yazın.", formSubject: "Portfolyo sitesinden mesaj",
    facts: "Bir de şunlar var", redraw: "yeniden çiz", touch: "İletişim:", copy: "Kopyala", copied: "kopyalandı!", top: "başa dön", close: "kapat ×",
    contents: "İçindekiler", screen: "görsel", experience: "Deneyim", certs: "Sertifikalar", openCert: "PDF'i aç", tools: "Araçlar",
    photo: "fotoğraf", numLocale: "tr-TR",
    "sec.cover": "kapak", "sec.hello": "merhaba", "sec.education": "eğitim", "sec.experience": "deneyim", "sec.skills": "yetkinlikler",
    "sec.projects": "projeler", "sec.cases": "projeler", "sec.certs": "sertifikalar", "sec.facts": "bir de şunlar var", "sec.thanks": "teşekkürler",
  } as MgnLabels,
  projects: [
    {
      slug: "proje-telemetri", name: "Uydu Telemetrisinde Anomali Tespiti", tagline: "Operatörü alarma boğmadan arızayı yakalamak", kind: "Makine öğrenmesi · Uzay sistemleri", year: "Aralık 2026",
      summary: "NASA'nın SMAP uydusu ve Curiosity gezgininin (MSL) gerçek telemetri verileri üzerinde uçtan uca çalışan bir anomali tespit sistemi. Her kanal için bir LSTM modeli sinyalin gelecek değerlerini tahmin ediyor, tahmin hatası kanala göre uyarlanan bir eşiği aşınca alarm veriyor. Isolation Forest'a göre yanlış alarmları [11 ila 71 kat] azalttı. Sonuçları ESA'nın anomali veri setinde de *dürüstçe* sınadım. Bulgular arXiv'e hazırlanan bir makalenin temelini oluşturuyor.",
      challenge: "Bir alarm çaldığında operatörün gerçekten bakmaya değer bir şey görmesini sağlamak.",
      points: ["Veri: NASA SMAP ve MSL'nin 81 kanalı ve 104 etiketli olay, doğrulama için ESA Anomaly Detection Benchmark (Mission 1)", "Yöntem: Telemanom tarzı LSTM tahminci, uyarlanır parametresiz eşik ve büyük bir sıçramanın küçük bir arızayı gizlemesini önleyen yinelemeli eşik araması", "Değerlendirme: nokta düzeltmesi olmadan olay bazlı precision, recall ve F1, ayrıca 10.000 adım başına yanlış alarm ve tespit gecikmesi", "Telemetriyi canlı gibi akıtan, alarmları önem derecesine göre sıralayan Streamlit operatör paneli; 66 birim testi"],
      stats: [{ value: 81, label: "telemetri kanalı" }, { value: 71, suffix: "x", label: "daha az yanlış alarm" }, { value: 66, label: "birim testi" }],
      tools: ["Python", "PyTorch", "scikit-learn", "pandas", "NumPy", "Streamlit", "Plotly", "pytest"],
      captions: ["Takılı kalan sinyal ve alarmı", "Yanlış alarmlar: 1.357'den 19'a", "Operatör paneli"],
      tag: "makale hazırlanıyor", href: "https://github.com/EraYeRdO/satellite-telemetry-anomaly",
    },
    {
      slug: "proje-psd", name: "Güç Spektral Yoğunluğu Kestirimi", tagline: "LMS ön filtrelemenin karşılaştırmalı analizi", kind: "Sinyal işleme · Haberleşme", year: "Şubat – Haziran 2026",
      summary: "LMS uyarlamalı ön filtrelemenin güç spektral yoğunluğu (PSD) kestirimine etkisini inceleyen karşılaştırmalı bir çalışma. Beş kestiriciyi üç farklı veri türü üzerinde *çok ölçütlü* bir değerlendirme çerçevesiyle karşılaştırdım; sonuçlar ön filtrelemenin doğruluğu [her durumda artırmadığını] gösteriyor. Bulgular, hazırlık aşamasındaki bir makalenin temelini oluşturuyor.",
      challenge: "LMS ön filtrelemenin kestirim doğruluğuna katkısını, nitelikleri birbirinden çok farklı sinyaller üzerinde nesnel ölçütlerle sınamak.",
      points: ["Yöntemler: Periodogram, Welch, AR-Burg, MUSIC ve LMS destekli Welch", "Veri: QPSK-OFDM haberleşme sinyali, EEG kayıtları (Bonn veri seti) ve ses gürültüsü", "Ölçütler: MSE, spektral varyans ve entropi, hesaplama süresi, PAPR ve diğerleri", "Analizin tamamı tek bir Python çalıştırmasıyla Excel/CSV raporları ve ısı haritaları olarak üretiliyor"],
      stats: [{ value: 5, label: "kestirici" }, { value: 3, label: "veri türü" }, { value: 1000, label: "EEG sinyali" }],
      tools: ["Python", "NumPy", "SciPy", "pandas", "scikit-learn", "Matplotlib", "openpyxl", "MATLAB"],
      captions: ["Ortalama MSE: klasik yöntemler ve LMS", "Spektrum", "Ses gürültüsü spektrogramları"],
      tag: "makale hazırlanıyor", href: "https://github.com/EraYeRdO/signal-processing-psd-project",
    },
    {
      slug: "proje-2fa", name: "Akıllı Kilit Sistemi", tagline: "Tek kullanımlık kodla iki adımlı doğrulama", kind: "Gömülü sistemler · Güvenlik", year: "Bitirme projesi, 2026",
      summary: "Fiziksel erişime *iki adımlı doğrulama* ekleyen, ESP32 tabanlı bir kilit sistemi. Tek kullanımlık 6 haneli kod masaüstü uygulamasından USB ile ya da Android uygulamasından Bluetooth ile iletiliyor ve [30 saniye sonra geçerliliğini yitiriyor].",
      challenge: "Fiziksel bir kilide, süresi sınırlı tek kullanımlık kodlarla ikinci bir doğrulama katmanı eklemek.",
      points: ["Donanım: ESP32, 4x4 tuş takımı, 16x2 I2C LCD, röle, 12 V solenoid kilit, LED'ler ve buzzer", "Python masaüstü uygulaması, kodu kriptografik olarak güvenli rastgele sayı üreteciyle oluşturup USB seri bağlantı üzerinden iletiyor", "Kotlin ile geliştirilen Android uygulaması aynı kodu Bluetooth üzerinden iletiyor", "ESP32, kodun geçerlilik süresini takip ediyor, tuş takımından girilen kodu doğruluyor ve kilidi röle aracılığıyla açıyor"],
      stats: [{ value: 6, label: "haneli kod" }, { value: 30, suffix: " sn", label: "geçerlilik" }, { value: 2, label: "istemci" }],
      tools: ["ESP32", "Arduino (C++)", "Python", "Tkinter", "Kotlin", "Android", "Bluetooth SPP", "UART"],
      captions: ["LCD ekran ve 4x4 tuş takımı", "6 haneli tek kullanımlık kod", "Kodun 30 saniyelik ömrü"],
      tag: "bitirme projesi", href: "https://github.com/EraYeRdO/2fa-project",
    },
    {
      slug: "proje-saglik", name: "Sağlık Takip Cihazı", tagline: "Hayati verilerin kablosuz uzaktan takibi", kind: "Donanım · Sinyal işleme", year: "Kasım 2024 – Ocak 2025",
      summary: "Yaşlı bireyler ve askeri personel için geliştirilen *kablosuz uzaktan izleme* platformunun donanım tarafı. Disiplinler arası bir ekipte [EKG simülasyonu, veri iletim devreleri ve PCB tasarımı] çalışmalarını yürüttüm.",
      challenge: "Hayati verileri kablosuz olarak uzaktan takip edebilen bir platformun donanımını geliştirmek.",
      points: ["EKG sinyal modellerini LTspice'ta simüle ederek doğruladım", "EKG, nabız, SpO₂ ve tansiyon verilerinin iletimi için devreler tasarladım", "PCB yerleşimini Altium Designer ile hazırladım"],
      stats: [{ value: 4, label: "hayati veri türü" }],
      tools: ["LTspice", "Altium Designer", "PCB", "Devre tasarımı"],
      captions: ["İletilen dört hayati veri", "EKG sinyali", "PCB"],
      tag: "ekip projesi",
    },
  ],
  jobs: [
    { title: "Armtek Elektrik", role: "Proje mühendisliği stajyeri", period: "Eyl 2026 – Oca 2027", text: "Trafo merkezleri için müşteri gereksinimlerini EPLAN Electric P8 şemalarına ve projeye hazır tasarımlara dönüştürüyorum." },
    { title: "CRC Elektronik", role: "Test mühendisliği stajyeri", period: "Haz – Eyl 2025", text: "Dört farklı DC güç sistemi ünitesini osiloskop, multimetre ve DC güç kaynaklarıyla fonksiyon ve yük testlerinden geçirdim; aynı ünitelerin üretiminde güç bileşenlerini ve bağlantılarını doğruladım." },
    { title: "Huawei Technologies Co. Ltd.", role: "Yapay zekâ araştırma stajyeri", period: "Haz – Eyl 2024", text: "Veri setlerini hazırlayıp büyük dil modellerini beş farklı yöntemle eğittim; çıktıları açıklanabilir yapay zekâ (XAI) yöntemleriyle değerlendirip bulguları raporladım. LLM mimarileri, öneri sistemleri ve uygulamalı makine öğrenmesi eğitimlerini tamamladım." },
  ] as MgnJob[],
  certWhen: ["29 Kasım 2024 · 3 sa 35 dk", "30 Kasım 2024 · 3 sa 10 dk", "5 Aralık 2024 · 2 sa 15 dk", "4 Aralık 2026 · 1 sa 15 dk"],
}

const en: typeof tr = {
  role: "Electrical-electronics engineer",
  docLabel: "Curriculum Vitae",
  traits: ["AI", "~star", "autonomous systems", "the universe", "~sine", "space", "~transistor", "simulation", "~neural", "algorithms", "~dragon", "signal processing", "~saturn", "electronic design"],
  greeting: "Hello.",
  bio: "I'm Eray. My journey began with curiosity about how things work, and it brought me to *engineering*. Now I'm trying to understand machines, intelligence, people and the universe we live in. I enjoy discovering connections between different disciplines, thinking about new ideas and turning what I learn into something tangible.\n\nThis site is a digital reflection of all that curiosity, of what I make and of [the questions I haven't answered yet].",
  education: [
    { title: "Marmara University", place: "Electrical-Electronics Engineering, Faculty of Technology", period: "2022\u00a0–\u00a02027", circled: true },
    { title: "Fen Bilimleri Anadolu Lisesi", place: "Graduated first in class", period: "2018\u00a0–\u00a02022" },
    { title: "18 Eylül Ortaokulu", place: "Graduated first in class", period: "2015\u00a0–\u00a02018" },
  ],
  cvNote: "Download my CV (PDF)",
  languages: [
    { name: "Turkish", level: "native", value: 1 },
    { name: "English", level: "C1", value: 0.84 },
    { name: "French", level: "A1", value: 0.17 },
  ],
  toolNote: "",
  skillsIntro: "",
  skills: ["ESP32", "Microcontroller programming", "Serial / UART communication", "Python, Tkinter", "Altium Designer", "PCB and circuit design", "Power electronics testing", "LTSpice, Proteus", "MATLAB, Simulink", "PSD estimation", "LMS adaptive filtering", "ECG signal modelling", "LLMs, explainable AI", "AutoCAD, EPLAN Electric P8, DIALux evo"],
  projectsNote: "tap a project for the details",
  factsNote: "off the CV",
  facts: [
    { doodle: "dumbbell", text: "I've been active in sports since 2025" },
    { doodle: "music", text: "I've played the piano since I was 7" },
    { doodle: "sail", text: "I trained in sailing for about two years" },
    { doodle: "rocket", text: "One of my dreams is to become an astronaut" },
  ],
  thanks: "Thank you",
  letter: "Thank you for taking a look at my site.\n\nIf you have a question about my projects or experience, you can write to me by email.",
  links: tr.links,
  labels: {
    scroll: "scroll", education: "Education", scan: "scan me", openCv: "Open my CV", languages: "Languages", skills: "Skills",
    more: "the full list is in my CV", projects: "Projects.", openCase: "Open the project:", challenge: "goal:", caseLink: "view the code on GitHub",
    formTitle: "or write to me here:", formName: "Your name (optional)", formMail: "Your email", formMsg: "Your message…", formSend: "Send", formErr: "Please write a message first.", formSubject: "Message from portfolio site",
    facts: "Fun facts", redraw: "draw again", touch: "Get in touch:", copy: "Copy", copied: "copied!", top: "back to top", close: "close ×",
    contents: "Contents", screen: "picture", experience: "Experience", certs: "Certificates", openCert: "Open the PDF", tools: "Tools",
    photo: "photo", numLocale: "en-US",
    "sec.cover": "cover", "sec.hello": "hello", "sec.education": "education", "sec.experience": "experience", "sec.skills": "skills",
    "sec.projects": "projects", "sec.cases": "projects", "sec.certs": "certificates", "sec.facts": "fun facts", "sec.thanks": "thank you",
  },
  projects: [
    {
      slug: "proje-telemetri", name: "Satellite Telemetry Anomaly Detection", tagline: "Catching faults without drowning operators in alarms", kind: "Machine learning · Space systems", year: "Dec 2026",
      summary: "An end-to-end anomaly detection system built on real telemetry from NASA's SMAP satellite and the Curiosity rover (MSL). For each channel an LSTM forecasts the next values, and an alarm fires when the forecast error crosses a threshold that adapts to that channel. Compared with an Isolation Forest it cut false alarms [11 to 71 times]. I also tested the results *honestly* on ESA's anomaly dataset. The findings form the basis of a paper being prepared for arXiv.",
      challenge: "To make sure that when an alarm goes off, the operator sees something worth looking at.",
      points: ["Data: 81 channels and 104 labelled events from NASA SMAP and MSL, with the ESA Anomaly Detection Benchmark (Mission 1) for validation", "Method: a Telemanom-style LSTM forecaster, an adaptive non-parametric threshold, and an iterative threshold search so one large spike cannot hide a smaller fault", "Evaluation: event-wise precision, recall and F1 without point adjustment, plus false alarms per 10,000 steps and detection latency", "A Streamlit operator dashboard that replays telemetry live and ranks alarms by severity; 66 unit tests"],
      stats: [{ value: 81, label: "telemetry channels" }, { value: 71, suffix: "x", label: "fewer false alarms" }, { value: 66, label: "unit tests" }],
      tools: ["Python", "PyTorch", "scikit-learn", "pandas", "NumPy", "Streamlit", "Plotly", "pytest"],
      captions: ["A stuck signal and its alarm", "False alarms: 1,357 down to 19", "The operator dashboard"],
      tag: "paper in preparation", href: "https://github.com/EraYeRdO/satellite-telemetry-anomaly",
    },
    {
      slug: "proje-psd", name: "Power Spectral Density Estimation", tagline: "A comparative analysis of LMS pre-filtering", kind: "Signal processing · Communications", year: "Feb – Jun 2026",
      summary: "A comparative study of how LMS adaptive pre-filtering affects power spectral density (PSD) estimation. I compared five estimators on three kinds of data with a *multi-metric* evaluation framework; the results show that pre-filtering [does not always improve] accuracy. The findings form the basis of a paper in preparation.",
      challenge: "To measure, with objective metrics and on very different signals, what LMS pre-filtering contributes to estimation accuracy.",
      points: ["Methods: Periodogram, Welch, AR-Burg, MUSIC and LMS-enhanced Welch", "Data: a QPSK-OFDM communication signal, EEG recordings (Bonn dataset) and audio noise", "Metrics: MSE, spectral variance and entropy, computation time, PAPR and more", "The whole analysis runs in a single Python pass and produces Excel/CSV reports and heatmaps"],
      stats: [{ value: 5, label: "estimators" }, { value: 3, label: "kinds of data" }, { value: 1000, label: "EEG signals" }],
      tools: ["Python", "NumPy", "SciPy", "pandas", "scikit-learn", "Matplotlib", "openpyxl", "MATLAB"],
      captions: ["Mean MSE: classical methods vs LMS", "Spectrum", "Audio noise spectrograms"],
      tag: "paper in preparation", href: "https://github.com/EraYeRdO/signal-processing-psd-project",
    },
    {
      slug: "proje-2fa", name: "Smart Lock System", tagline: "Two-factor authentication with a one-time code", kind: "Embedded systems · Security", year: "Graduation project, 2026",
      summary: "An ESP32-based lock system that adds *two-factor authentication* to physical access. The one-time 6-digit code is delivered from a desktop app over USB or from an Android app over Bluetooth, and [expires after 30 seconds].",
      challenge: "To add a second authentication layer to a physical lock with short-lived one-time codes.",
      points: ["Hardware: ESP32, 4x4 keypad, 16x2 I2C LCD, relay, 12 V solenoid lock, LEDs and a buzzer", "A Python desktop app generates the code with a cryptographically secure random number generator and sends it over USB serial", "An Android app developed in Kotlin sends the same code over Bluetooth", "The ESP32 tracks the code's lifetime, checks the code typed on the keypad and opens the lock through the relay"],
      stats: [{ value: 6, label: "digit code" }, { value: 30, suffix: " s", label: "lifetime" }, { value: 2, label: "clients" }],
      tools: ["ESP32", "Arduino (C++)", "Python", "Tkinter", "Kotlin", "Android", "Bluetooth SPP", "UART"],
      captions: ["LCD and 4x4 keypad", "6-digit one-time code", "The code's 30-second lifetime"],
      tag: "graduation project", href: "https://github.com/EraYeRdO/2fa-project",
    },
    {
      slug: "proje-saglik", name: "Health Monitoring Device", tagline: "Wireless remote monitoring of vital signs", kind: "Hardware · Signal processing", year: "Nov 2024 – Jan 2025",
      summary: "The hardware side of a *wireless remote monitoring* platform for elderly people and military personnel. In an interdisciplinary team I carried out the [ECG simulation, data transmission circuits and PCB design].",
      challenge: "To develop the hardware of a platform that monitors vital signs wirelessly.",
      points: ["I validated ECG signal models by simulating them in LTspice", "I designed circuits that carry ECG, heart rate, SpO₂ and blood pressure data", "I laid out the PCB in Altium Designer"],
      stats: [{ value: 4, label: "kinds of vital-sign data" }],
      tools: ["LTspice", "Altium Designer", "PCB", "Circuit design"],
      captions: ["The four vital signs it carries", "ECG signal", "PCB"],
      tag: "team project",
    },
  ],
  jobs: [
    { title: "Armtek Elektrik", role: "Project engineering intern", period: "Sep 2026 – Jan 2027", text: "I turn customer requirements for transformer substations into EPLAN Electric P8 schematics and project-ready designs." },
    { title: "CRC Elektronik", role: "Test engineering intern", period: "Jun – Sep 2025", text: "I ran functional and load tests on four types of DC power system units with oscilloscopes, multimeters and DC power supplies, and validated power components and connections during their production." },
    { title: "Huawei Technologies Co. Ltd.", role: "AI research intern", period: "Jun – Sep 2024", text: "I prepared datasets and trained large language models with five training methods, evaluated their outputs with explainable AI (XAI) methods and documented the findings. I also completed training on LLM architectures, recommender systems and applied machine learning." },
  ],
  certWhen: ["29 November 2024 · 3 h 35 min", "30 November 2024 · 3 h 10 min", "5 December 2024 · 2 h 15 min", "4 December 2026 · 1 h 15 min"],
}

// Görseller ve renkler iki dilde aynı
const LOOK = [
  { accent: "#5c4f8f", coverImage: P + "tlm-sinyal.png", images: [P + "tlm-sinyal.png", P + "tlm-alarm.png", P + "tlm-panel.png"], screens: ["image", "image", "chart"] },
  { accent: "#2d8f80", coverImage: P + "psd-spektrum.png", images: [A + "psd-lms-mse.jpg", P + "psd-spektrum.png", A + "psd-spektrogram.jpg"], screens: ["chart", "image", "chart"] },
  { accent: "#c0703f", coverImage: P + "2fa-kod.png", images: [P + "2fa-tus.png", P + "2fa-kod.png", P + "2fa-sure.png"], screens: ["image", "image", "image"] },
  { accent: "#3f5f8f", coverImage: P + "saglik-ekg.png", images: [P + "saglik-veri.png", P + "saglik-ekg.png", P + "saglik-pcb.png"], screens: ["image", "image", "image"] },
]
const T = "/assets/tools/"
const TOOLS: MgnTool[] = [
  { name: "Altium Designer", mark: "", bg: "", fg: "", icon: T + "altium.png", fit: "full" },
  { name: "LTspice", mark: "", bg: "", fg: "", icon: T + "ltspice.svg" },
  { name: "Proteus Professional", mark: "", bg: "", fg: "", icon: T + "proteus.svg" },
  { name: "MATLAB", mark: "", bg: "", fg: "", icon: T + "matlab.svg" },
  { name: "Simulink", mark: "", bg: "", fg: "", icon: T + "simulink.png" },
  { name: "Simscape", mark: "", bg: "", fg: "", icon: T + "simscape.png", fit: "wide" },
  { name: "DIALux", mark: "", bg: "", fg: "", icon: T + "dialux.png", fit: "wide" },
  { name: "DIALux evo", mark: "", bg: "", fg: "", icon: T + "dialuxevo.png", fit: "wide" },
  { name: "AutoCAD", mark: "", bg: "", fg: "", icon: T + "autocad.svg" },
  { name: "EPLAN Electric P8", mark: "", bg: "", fg: "", icon: T + "eplan.png", fit: "wide" },
  { name: "Python", mark: "", bg: "", fg: "", icon: T + "python.svg" },
  { name: "Microsoft Word", mark: "", bg: "", fg: "", icon: T + "word.svg" },
  { name: "Microsoft Excel", mark: "", bg: "", fg: "", icon: T + "excel.svg" },
  { name: "Microsoft PowerPoint", mark: "", bg: "", fg: "", icon: T + "powerpoint.svg" },
  { name: "Canva", mark: "", bg: "", fg: "", icon: T + "canva.svg" },
  { name: "Adobe Photoshop", mark: "", bg: "", fg: "", icon: T + "photoshop.svg", fit: "full" },
  { name: "Adobe Premiere Pro", mark: "", bg: "", fg: "", icon: T + "premiere.svg", fit: "full" },
]
const CERTS = [
  { title: "MATLAB Onramp", org: "MathWorks", f: "MathWorks-MATLAB-Onramp" },
  { title: "Simulink Onramp", org: "MathWorks", f: "MathWorks-Simulink-Onramp" },
  { title: "Simscape Onramp", org: "MathWorks", f: "MathWorks-Simscape-Onramp" },
  { title: "Introduction to Artificial Intelligence", org: "IBM SkillsBuild", f: "IBM-SkillsBuild-Intro-to-AI" },
]

export function content(lang: Lang) {
  const c = lang === "tr" ? tr : en
  return {
    ...c,
    projects: c.projects.map((p, i) => ({ ...p, ...LOOK[i] })) as MgnProject[],
    tools: TOOLS,
    certs: CERTS.map((x, i) => ({ title: x.title, org: x.org, when: c.certWhen[i], image: A + x.f + ".jpg", href: A + x.f + ".pdf" })) as MgnCert[],
    cvUrl: CV,
    cv: CV,
  }
}
