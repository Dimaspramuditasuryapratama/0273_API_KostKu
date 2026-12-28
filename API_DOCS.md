# KostKu API Documentation

Base URL Lokal: `http://localhost:3000`

## Auth
- `POST /api/auth/register` — Registrasi penghuni (`tenant`)
- `POST /api/auth/login` — Login & dapatkan `accessToken` + `refreshToken`
- `POST /api/auth/refresh` — Perbarui `accessToken`
- `POST /api/auth/logout` — Revoke `refreshToken`

## Rooms (`Authorization: Bearer <token>`)
- `GET /api/rooms` — Daftar semua kamar
- `GET /api/rooms/:id` — Detail kamar
- `POST /api/rooms` — Tambah kamar *(Admin only)*
- `PUT /api/rooms/:id` — Update kamar / assign penghuni *(Admin only)*
- `DELETE /api/rooms/:id` — Hapus kamar *(Admin only)*

## Bills (`Authorization: Bearer <token>`)
- `GET /api/bills` — Daftar tagihan (Admin: semua, Tenant: miliknya saja)
- `POST /api/bills` — Buat tagihan bulanan *(Admin only)*
- `PATCH /api/bills/:id/pay` — Konfirmasi pembayaran oleh penghuni
- `PATCH /api/bills/:id/verify` — Verifikasi lunas *(Admin only)*

## Tickets (`Authorization: Bearer <token>`)
- `GET /api/tickets` — Daftar tiket keluhan (Admin: semua, Tenant: miliknya saja)
- `POST /api/tickets` — Ajukan tiket keluhan baru
- `PATCH /api/tickets/:id` — Update status & respon admin *(Admin only)*