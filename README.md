# KostKu API — RESTful Backend Service Manajemen Kos

RESTful API untuk sistem manajemen kos (manajemen kamar, tagihan bulanan, dan tiket keluhan penghuni) dengan **Layered Architecture**, autentikasi **JWT (Access & Refresh Token)**, otorisasi **RBAC (`admin` / `tenant`)**, serta validasi input **Zod**.

Proyek ini dibuat untuk memenuhi tugas **UCP 2 — Pengembangan Web Service (PWS-TI503-20261)**.

---

## 👤 Identitas Mahasiswa
- **Nama:** Dimas Pramudita Surya Pratama
- **NIM:** 20240140273
- **Program Studi:** Teknologi Informasi — Universitas Muhammadiyah Yogyakarta

---

## 🔗 Tautan Pengumpulan
- **Repository GitHub:** https://github.com/Dimaspramuditasuryapratama/0273_API_KostKu
- **Deployment Vercel (Production):** https://0273-api-kost-ku.vercel.app
- **Dokumentasi Endpoint:** [`API_DOCS.md`](./API_DOCS.md)

---

## 🛠️ Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database:** PostgreSQL (Hosted on Supabase)
- **Authentication & Security:** JWT (Access & Refresh Token), Bcrypt, Helmet, CORS, Express Rate Limit
- **Validation:** Zod
- **Testing:** Jest & Supertest
- **Deployment:** Vercel (Serverless)

---

## Web Dashboard Prototype

Selain RESTful API, proyek ini juga dilengkapi antarmuka web sederhana (`public/index.html`) menggunakan Tailwind CSS untuk memudahkan pengujian dan demo langsung di browser.

- **Akses Live:** `https://0273-api-kost-ku.vercel.app`
- **Akses Lokal:** `http://localhost:3000` (setelah menjalankan `node index.js`)
- **Status Health Check API:** `GET /api`

### Fitur Berdasarkan Role (RBAC)
- **Admin:** Kelola data kamar (Tambah, Edit, Hapus) dan membuat tagihan bulanan.
- **Tenant:** Melihat daftar kamar, membayar tagihan (`unpaid`), serta mengajukan tiket keluhan.

### Akun Demo
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@kostku.com` | `password` |
| **Tenant** | `andi@kostku.com` | `password123` |

## 📅 Log Progres Harian

### Hari 1 — Minggu, 27 Desember 2026 (Target: Fondasi & Database)
**Status:** ✅ Selesai (6 commit awal)
- [x] Inisialisasi repositori Git & proyek Node.js (`package.json`, `.gitignore`)
- [x] Instalasi dependensi utama & development (`express`, `pg`, `bcryptjs`, `jsonwebtoken`, `zod`, `helmet`, `express-rate-limit`, `jest`, `supertest`)
- [x] Penambahan template konfigurasi environment (`.env.example`) dan `README.md` awal
- [x] Perancangan skema relasional PostgreSQL (`database/001_schema.sql`: `users`, `refresh_tokens`, `rooms`, `bills`, `tickets`)
- [x] Penambahan data awal / seeder (`database/002_seed.sql`)
- [x] Setup koneksi pool PostgreSQL (`src/config/db.js`) dan server Express dasar dengan endpoint healthcheck (`src/app.js`, `index.js`)
- [x] Push repositori awal ke GitHub (`0273_API_KostKu`)

### Hari 2 — Senin, 28 Desember 2026 (Target: Layered Code, Security, Testing & Deploy)
**Status:** ⏳ Direncanakan (Target: 25+ total commit)
- [x] Implementasi middleware keamanan (`authMiddleware.js`, `rateLimiter.js`, `errorHandler.js`, `validate.js`)
- [x] Modul Autentikasi (`register`, `login`, `refresh token`, `logout` dengan revocation)
- [x] Modul Manajemen Kamar Kos (`rooms`: CRUD admin & view tenant)
- [x] Modul Tagihan Bulanan (`bills`: generate tagihan, konfirmasi bayar, verifikasi admin)
- [x] Modul Keluhan / Maintenance Ticket (`tickets`: lapor keluhan & update status admin)
- [x] Unit & Integration Testing menggunakan Jest & Supertest (`tests/api.test.js`)
- [x] Konfigurasi `vercel.json` dan deployment ke Vercel + Cloud PostgreSQL
- [x] Dokumentasi Postman Collection & finalisasi laporan Google Docs

---

## 🏗️ Arsitektur Proyek (Layered Architecture)
```text
kostku-api/
├── database/
│   ├── 001_schema.sql      # Skema tabel PostgreSQL
│   └── 002_seed.sql        # Data awal (admin, tenant, kamar)
├── src/
│   ├── config/             # Konfigurasi koneksi PostgreSQL (pg pool)
│   ├── controllers/        # Handler request & response HTTP
│   ├── middlewares/        # Auth JWT, RBAC, Zod validator, rate limiter, error handler
│   ├── repositories/       # Query SQL terparameterisasi
│   ├── routes/             # Definisi endpoint Express
│   ├── services/           # Logika bisnis & isolasi data tenant
│   ├── validators/         # Skema validasi Zod
│   └── app.js              # Konfigurasi aplikasi Express
├── tests/
│   └── api.test.js         # Automated test (Jest & Supertest)
├── API_DOCS.md             # Referensi lengkap endpoint
├── index.js                # Entry point server
├── vercel.json             # Konfigurasi deployment Vercel
└── package.json
```
## 🚀 Cara Menjalankan Lokal
1. Clone repositori:
```bash
git clone [https://github.com/Dimaspramuditasuryapratama/0273_API_KostKu.git](https://github.com/Dimaspramuditasuryapratama/0273_API_KostKu.git)
cd 0273_API_KostKu
``` 
2. Install dependensi:
```bash
npm install
```

3. Konfigurasi Environment Variables
Salin .env.example menjadi .env, lalu sesuaikan nilainya:

Cuplikan kode
```bash
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@host:port/dbname
JWT_SECRET=your_long_random_secret
JWT_REFRESH_SECRET=your_other_long_random_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

4. Jalankan Skema & Seed Database
Eksekusi database/001_schema.sql dan database/002_seed.sql di PostgreSQL / Supabase.

5. Jalankan server:
```bash
npm run dev
```
Akses healthcheck di http://localhost:3000. 

🧪 Menjalankan Pengujian (Jest & Supertest)
``` bash
npm test
```
Mencakup 8 skenario pengujian: healthcheck, 404 handler, validasi Zod, proteksi token (401/403), RBAC (403 untuk role tenant), dan autentikasi endpoint /api/bills & /api/tickets.

📌 Ringkasan Endpoint Utama
- Auth: POST /api/auth/register, POST /api/auth/login, POST /api/auth/refresh, POST /api/auth/logout

- Rooms: GET /api/rooms, GET /api/rooms/:id, POST /api/rooms (Admin), PUT /api/rooms/:id (Admin), DELETE /api/rooms/:id (Admin)

- Bills: GET /api/bills, POST /api/bills (Admin), PATCH /api/bills/:id/pay, PATCH /api/bills/:id/verify (Admin)

- Tickets: GET /api/tickets, POST /api/tickets, PATCH /api/tickets/:id (Admin)

Detail lengkap tersedia di API_DOCS.md.

## 🔗 Tautan Pengumpulan
- GitHub: https://github.com/Dimaspramuditasuryapratama/0273_API_KostKu

- Vercel (Live API): [https://0273-api-kost-ku.vercel.app](https://0273-api-kost-ku.vercel.app)

- Google Docs (Laporan): https://docs.google.com/document/d/1xiLVox938pDenzkFVmfnJVAlxIMTyh6jXtmhN7lBerg/edit?usp=sharing
