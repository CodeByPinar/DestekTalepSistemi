# Talep Yönetim API (Backend)

Modern destek talep ve mesajlaşma sisteminin backend katmanıdır.

---

## 🏗️ Teknoloji Yığını

* .NET 8 Web API
* Entity Framework Core
* MSSQL
* JWT Authentication
* BCrypt Şifre Hashleme
* Swagger (OpenAPI)

---

## 📦 Proje Yapısı

```
TalepYonetimSistemi/
│
├── Controllers/
├── Data/
├── Entities/
├── DTOs/
├── Services/
├── Program.cs
└── appsettings.json
```

---

## 🔐 Kimlik Doğrulama

Sistem JWT tabanlı authentication kullanır.

### Login Endpoint

```
POST /api/Kimlik/giris
```

Başarılı giriş sonrası JWT token döner.

Token header içinde gönderilmelidir:

```
Authorization: Bearer {token}
```

---

## 📋 Özellikler

* Kullanıcı kayıt ve giriş sistemi
* Rol bazlı yetkilendirme
* Talep oluşturma
* Talep listeleme
* Talep durum güncelleme
* Talep mesajlaşma sistemi
* Yetki kontrollü endpointler

---

## 🗄️ Veritabanı

MSSQL kullanılmaktadır.

### Connection String

`appsettings.json` içinde:

```
"ConnectionStrings": {
  "VarsayilanBaglanti": "Server=YOUR_SERVER;Database=TalepDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"
}
```

---

## 🚀 Çalıştırma

### Migration Oluşturma

```
dotnet ef migrations add InitialCreate
```

### Veritabanını Güncelleme

```
dotnet ef database update
```

### Projeyi Çalıştırma

```
dotnet run
```

Swagger:

```
https://localhost:7075/swagger
```

---

## 📌 Version 1

* JWT Authentication
* Talep CRUD
* Mesajlaşma
* Dashboard verileri için endpointler

---

## 🔮 Gelecek Sürümler

* SignalR gerçek zamanlı mesajlaşma
* Rol bazlı detaylı yetkilendirme
* Audit Log sistemi
* Docker desteği
* CI/CD pipeline

---

## 👩‍💻 Geliştirici

Pınar Topuz
Full Stack Developer
