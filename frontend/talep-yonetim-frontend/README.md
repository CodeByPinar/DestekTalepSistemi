# Talep Yönetim Sistemi (Frontend)

Modern, karanlık temalı ve dashboard odaklı destek talep yönetim sistemi arayüzüdür.

---

## 🚀 Teknoloji Yığını

* React (Vite)
* React Router DOM
* Axios
* JWT Decode
* Chart.js
* Modern Dark Dashboard UI

---

## 🏗️ Mimari Yapı

```
talep-yonetim-frontend/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── vite.config.js
```

---

## 🔐 Kimlik Doğrulama

Frontend JWT tabanlı authentication kullanır.

* Login sonrası token localStorage'a kaydedilir
* Axios interceptor ile tüm isteklerde otomatik gönderilir
* JWT decode edilerek kullanıcı bilgileri alınır

### Token Saklama

```
localStorage.setItem("token", token);
```

### Authorization Header

```
Authorization: Bearer {token}
```

---

## 📋 Özellikler

* JWT Login sistemi
* Rol bilgisi çekme
* Dashboard istatistik kartları
* Talep listeleme
* Talep detay görüntüleme
* Mesajlaşma arayüzü
* Avatar sistemi
* Durum badge sistemi
* Talep oluşturma modal
* Arama ve filtreleme
* Chart.js grafik dashboard

---

## 🎨 UI Özellikleri

* Dark modern tasarım
* Sol sidebar navigasyon
* İstatistik kartları
* Renkli durum badge'leri
* Mesaj baloncuk sistemi
* Otomatik scroll
* Responsive yapı

---

## 🔎 Dashboard Özellikleri

* Toplam talep sayısı
* Açık talep sayısı
* Kapalı talep sayısı
* Grafik gösterimi (Doughnut Chart)

---

## ⚙️ API Bağlantısı

`src/services/api.js` içinde base URL tanımlıdır:

```
const api = axios.create({
  baseURL: "https://localhost:7075/api"
});
```

---

## 📦 Kurulum

```
npm install
```

### Development Mod

```
npm run dev
```

Varsayılan adres:

```
http://localhost:5173
```

---

## 📌 Version 1

* Login ekranı
* Dashboard
* Talep listesi
* Talep detay
* Mesajlaşma
* Grafik
* Modal oluşturma

---

## 🔮 Gelecek Sürümler

* Gerçek zamanlı mesaj (SignalR)
* Rol bazlı UI
* Bildirim sistemi
* Çoklu dil desteği
* Mobil optimize tasarım
* PWA desteği

---

## 👩‍💻 Geliştirici

Pınar Topuz
Full Stack Developer

---

Modern full-stack destek sistemi arayüzü.
