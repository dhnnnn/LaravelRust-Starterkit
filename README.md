# Laravel Rust Starter Kit

Backend starter kit berbasis **[Laravel for Rust](https://laravel.com/rust/docs)** dengan frontend Inertia + React + TypeScript + Tailwind.

## Fitur Bawaan

- PostgreSQL (via `laravel-rust` fitur `database-postgres`)
- Session, cache, dan queue berbasis database (tanpa dependency eksternal)
- Redis siap pakai (opsional — aktifkan jika dibutuhkan)
- Inertia v3 + React + Vite untuk frontend
- Migrations, seeders, factories, dan testing setup

## Persyaratan

- Rust 1.99+ (`rustup`)
- Node.js 24+ (`node -v`)
- PostgreSQL 14+ (disarankan [Postgres.app](https://postgresapp.com) di macOS)

## Quickstart

```bash
# 1. Buat database
createdb starterkit

# 2. Siapkan environment
cp .env.example .env
# sesuaikan DATABASE_URL bila perlu:
# DATABASE_URL=postgres://postgres@127.0.0.1/starterkit

# 3. Install dependencies frontend
npm install

# 4. Jalankan migrasi + seeder
cargo run -- migrate --seed

# 5. Development (server + queue worker + vite sekaligus)
npm run dev
```

Aplikasi berjalan di `http://localhost:8000`.

> Akun uji dari seeder: `test@example.com`

## Perintah Berguna

```bash
cargo run                       # jalankan server saja
cargo run -- queue:work         # jalankan queue worker
cargo run -- migrate            # migrasi database
cargo run -- migrate --seed     # migrasi + seeder
cargo run -- route:list         # daftar route
cargo test                      # test suite
cargo clippy --all-targets      # lint Rust
npm run build                   # build aset frontend produksi
npm run types:check             # typecheck frontend
```

## Struktur Proyek

| Path | Isi |
|---|---|
| `src/app.rs` | Konfigurasi aplikasi (migrasi, auth, routing, middleware) |
| `src/routes/` | Definisi route (`web.rs`, `api.rs`, `channels.rs`) |
| `src/http/handlers/` | Handler request per resource |
| `src/models/` | Model, factory, policy |
| `src/config/` | Struct konfigurasi aplikasi |
| `src/console/` | Console commands |
| `src/events/`, `src/listeners/` | Events & listeners |
| `database/migrations/` | Migrasi database |
| `database/seeders/` | Seeder |
| `resources/js/pages/` | Halaman Inertia (React) |
| `tests/` | Feature & component tests |

## Menambahkan Fitur Baru

Pola umum menambah resource (contoh: `posts`):

1. **Migration** — buat `database/migrations/0002_01_01_000000_create_posts_table.rs`
2. **Model** — tambah `src/models/post.rs` (beserta factory & policy di file yang sama), daftarkan di `src/models/mod.rs`
3. **Handler** — buat `src/http/handlers/post.rs` dengan action standar (`index`, `show`, `store`, `update`, `destroy`)
4. **Route** — daftarkan di `src/routes/api.rs` atau `src/routes/web.rs`
5. **Halaman** — buat komponen Inertia di `resources/js/pages/Posts/`
6. **Test** — tulis feature test di `tests/`

## Redis (Opsional)

Secara default cache & queue memakai driver database agar mudah mulai. Untuk aktifkan Redis:

```bash
# jalankan redis lokal, lalu di .env:
CACHE_STORE=redis
QUEUE_CONNECTION=redis
```

## Dokumentasi Framework

- Panduan aplikasi: [laravel.com/rust/docs](https://laravel.com/rust/docs)
- Skill docs berversion tersedia di `.agents/skills/` (lihat `AGENTS.md`)

## Lisensi

MIT
