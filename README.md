# KostKu API — Manajemen Kos & Tagihan

RESTful API berbasis **Node.js, Express, dan PostgreSQL** untuk pengelolaan kamar kos, tagihan bulanan, dan tiket keluhan penghuni. Proyek ini dibangun sebagai pemenuhan tugas integratif **UCP 2 — Pengembangan Web Servis (PWS-TI503-20261)** untuk memvalidasi ketercapaian CPL05 (CPMK 3, CPMK 4, dan CPMK 5).

---

## 🛠️ Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database:** PostgreSQL
- **Security:** Bcryptjs, JSON Web Token (Access & Refresh Token), RBAC (`admin` & `tenant`), Helmet, CORS, Express Rate Limit, Zod Validation
- **Testing:** Jest & Supertest
- **Deployment:** Vercel (Serverless) & Cloud PostgreSQL (Neon / Supabase)

---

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
├── database/           # Skema SQL & Seed PostgreSQL
├── src/
│   ├── config/         # Koneksi database
│   ├── middlewares/    # JWT, RBAC, Rate Limit, Validasi, Error Handler
│   ├── repositories/   # Query SQL (Data Access Layer)
│   ├── services/       # Logika bisnis (Business Logic Layer)
│   ├── controllers/    # HTTP Request/Response Handler
│   ├── routes/         # Definisi endpoint API
│   ├── validators/     # Skema validasi input (Zod)
│   └── app.js          # Konfigurasi Express app
├── tests/              # Unit & Integration test (Jest + Supertest)
├── index.js            # Entry point server & Vercel
└── vercel.json         # Konfigurasi deployment Vercel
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

3. Salin .env.example menjadi .env, lalu sesuaikan DATABASE_URL dan secret JWT.

4. Jalankan skema database database/001_schema.sql dan database/002_seed.sql di PostgreSQL.

5. Jalankan server:
```bash
npm run dev
``` 

## 🔗 Tautan Pengumpulan
- GitHub: https://github.com/Dimaspramuditasuryapratama/0273_API_KostKu

- Vercel (Live API): (akan ditambahkan setelah deploy)

- Google Docs (Laporan): (akan ditambahkan setelah selesai)
