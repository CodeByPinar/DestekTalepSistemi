# Destek Talep Yönetim Sistemi

Modern, full‑stack ve dashboard odaklı destek talep ve mesajlaşma platformu.

Version: 1.0.0

---

## 🚀 Proje Amacı

Bu proje, kurum içi veya müşteri destek süreçlerini dijitalleştirmek amacıyla geliştirilmiş modern bir talep yönetim sistemidir.

Kullanıcılar talep oluşturabilir, destek personeli talepleri yönetebilir ve talep içi mesajlaşma gerçekleştirebilir.

Sistem JWT tabanlı kimlik doğrulama ve rol bazlı yetkilendirme kullanır.

---

# 🏗️ Mimari Yapı (Monorepo)

```
DestekTalepSistemi/
│
├── backend/
│   └── TalepYonetimSistemi/
│
├── frontend/
│   └── talep-yonetim-frontend/
│
├── README.md
└── .gitignore
```

---

# ⚙️ Kullanılan Teknolojiler

## Backend

* .NET 8 Web API
* Entity Framework Core
* MSSQL
* JWT Authentication
* BCrypt password hashing
* Swagger (OpenAPI)

## Frontend

* React (Vite)
* React Router DOM
* Axios
* JWT Decode
* Chart.js
* Modern Dark Dashboard UI

---

# 🔐 Kimlik Doğrulama ve Güvenlik

* JWT tabanlı authentication
* Rol bazlı yetkilendirme
* Token header ile gönderilir

```
Authorization: Bearer {token}
```

* Şifreler BCrypt ile hashlenir
* Protected endpointler [Authorize] ile korunur

---

# ✨ Version 1 Özellikleri

## 👤 Kullanıcı İşlemleri

* Kullanıcı kayıt
* Kullanıcı giriş
* JWT token üretimi
* Rol bilgisi taşıma

## 🎫 Talep Yönetimi

* Talep oluşturma
* Talep listeleme
* Talep detay görüntüleme
* Talep durum güncelleme
* Talep atama

## 💬 Mesajlaşma

* Talep içi mesajlaşma
* Avatar sistemi
* Mesaj baloncuk UI
* Otomatik scroll
* Zaman bilgisi gösterimi

## 📊 Dashboard

* Toplam talep sayısı
* Açık talep sayısı
* Kapalı talep sayısı
* Chart.js doughnut grafik
* Durum badge sistemi

## 🔎 Filtreleme

* Başlığa göre arama
* Duruma göre filtreleme
* Modal ile talep oluşturma

---

# 📦 Kurulum

## Backend

```
cd backend/TalepYonetimSistemi
dotnet restore
dotnet ef database update
dotnet run
```

Swagger:

```
https://localhost:7075/swagger
```

---

## Frontend

```
cd frontend/talep-yonetim-frontend
npm install
npm run dev
```

Varsayılan adres:

```
http://localhost:5173
```

---

# 🗄️ Veritabanı

Connection string backend `appsettings.json` içindedir:

```
"ConnectionStrings": {
  "VarsayilanBaglanti": "Server=YOUR_SERVER;Database=TalepDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"
}
```

---

# 📌 API Endpoint Örnekleri

### Login

```
POST /api/Kimlik/giris
```

### Talep Listeleme

```
GET /api/Talepler
```

### Talep Detay

```
GET /api/Talepler/{id}
```

### Mesaj Gönderme

```
POST /api/Talepler/{id}/mesajlar
```

---

# 🎨 UI Özellikleri

* Modern dark theme
* Sol sidebar navigasyon
* Dashboard kart sistemi
* Durum badge renk sistemi
* Responsive yapı

---

# 🔮 Version 2 Roadmap

* SignalR ile gerçek zamanlı mesajlaşma
* Rol bazlı UI
* Bildirim sistemi
* Audit log
* Docker containerization
* CI/CD pipeline
* Cloud deployment (Azure / Vercel)

---

# 📊 Proje Seviyesi

Bu proje mid‑level full‑stack SaaS mimarisi örneğidir.

Monorepo yapısı ile ölçeklenebilir şekilde tasarlanmıştır.

---

# 👩‍💻 Geliştirici

Pınar Topuz
Full Stack Developer

---

Version 1.0.0 – Production Ready MVP
