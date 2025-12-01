# Todo API Backend - Express.js + Supabase

Backend REST API untuk aplikasi Todo menggunakan Express.js yang terhubung ke database Supabase dengan autentikasi token.

## 📋 Fitur

- ✅ CRUD Todo (Create, Read, Update, Delete)
- 🔐 Autentikasi menggunakan Supabase Auth Token
- 🗄️ Database Supabase dengan PostgreSQL
- 🐳 Docker support
- 📮 Postman Collection untuk testing

## 🛠️ Teknologi

- **Node.js** + **Express.js**
- **Supabase JS** (Server SDK)
- **Supabase** Database & Auth
- **Docker** untuk containerization

## 📁 Struktur Project

```
backend/
├── server.js                 # Entry point aplikasi
├── routes/
│   └── todos.js             # Routes untuk CRUD Todo
├── middleware/
│   └── auth.js              # Middleware verifikasi token
├── services/
│   └── supabase.js          # Supabase client configuration
├── package.json             # Dependencies
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
├── .env.example             # Template environment variables
├── .gitignore              # Git ignore file
├── supabase_table.sql      # SQL untuk membuat tabel
├── postman_collection.json  # Postman collection
├── postman_environment.json # Postman environment
└── README.md               # Dokumentasi
```

## 🚀 Setup & Installation

### 1. Clone & Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup Database Supabase

#### a. Buat Project di Supabase
1. Buka [https://supabase.com](https://supabase.com)
2. Buat project baru atau gunakan project yang sudah ada
3. Catat **URL** dan **Service Role Key** dari Settings > API

#### b. Buat Tabel di Supabase
1. Buka Supabase Dashboard → SQL Editor
2. Copy isi file `supabase_table.sql`
3. Paste dan jalankan SQL query tersebut

SQL yang akan dijalankan:
```sql
create table if not exists todos (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  is_done boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_todos_user_id on todos(user_id);
```

### 3. Setup Environment Variables

Copy `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```

Edit file `.env` dan isi dengan kredensial Supabase Anda:
```env
PORT=4000

SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_JWT_SECRET=your-jwt-secret
```

**Cara mendapatkan kredensial:**
1. **SUPABASE_URL**: Supabase Dashboard → Settings → API → Project URL
2. **SUPABASE_SERVICE_ROLE_KEY**: Supabase Dashboard → Settings → API → service_role key (secret)
3. **SUPABASE_JWT_SECRET**: Supabase Dashboard → Settings → API → JWT Secret

### 4. Jalankan Server

**Development mode (dengan nodemon):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server akan berjalan di `http://localhost:4000`

## 🐳 Menjalankan dengan Docker

### Build dan Run dengan Docker

```bash
# Build image
docker build -t todo-api .

# Run container
docker run -p 4000:4000 --env-file .env todo-api
```

### Menggunakan Docker Compose

```bash
# Start
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f
```

## 📡 API Endpoints

Base URL: `http://localhost:4000/api`

### Authentication
Semua endpoint (kecuali `/`) memerlukan header:
```
Authorization: Bearer <access_token>
```

### Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Status server (tanpa auth) |
| GET | `/api/todos` | Ambil semua todo user |
| POST | `/api/todos` | Buat todo baru |
| GET | `/api/todos/:id` | Ambil detail todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Hapus todo |

### Contoh Request & Response

#### POST /api/todos - Buat Todo Baru
**Request:**
```json
{
  "title": "Belajar Supabase",
  "description": "Membuat REST API dengan Express"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Belajar Supabase",
    "description": "Membuat REST API dengan Express",
    "is_done": false,
    "created_at": "2025-12-01T10:00:00Z",
    "updated_at": "2025-12-01T10:00:00Z"
  },
  "message": "Todo created successfully"
}
```

#### PUT /api/todos/:id - Update Todo
**Request:**
```json
{
  "title": "Belajar Supabase - Updated",
  "is_done": true
}
```

## 📮 Testing dengan Postman

### 1. Import Collection & Environment

#### Import Collection:
1. Buka Postman
2. Klik **Import**
3. Pilih file `postman_collection.json`

#### Import Environment:
1. Klik icon gear ⚙️ di kanan atas
2. Klik **Import**
3. Pilih file `postman_environment.json`
4. Pilih environment "Todo API - Environment"

### 2. Setup Access Token

#### Cara Mendapatkan Access Token:

**Opsi 1: Menggunakan Supabase Dashboard**
1. Buka Supabase Dashboard → Authentication → Users
2. Buat user baru atau gunakan user yang sudah ada
3. Gunakan Supabase Client di frontend untuk login dan dapatkan access token

**Opsi 2: Menggunakan API Supabase Auth**
```bash
curl -X POST 'https://xxxxx.supabase.co/auth/v1/token?grant_type=password' \
-H 'apikey: YOUR_ANON_KEY' \
-H 'Content-Type: application/json' \
-d '{
  "email": "user@example.com",
  "password": "password123"
}'
```

#### Set Token di Postman:
1. Buka Postman Environment "Todo API - Environment"
2. Edit variable `access_token`
3. Paste token yang didapat dari login
4. Save

### 3. Menjalankan Test

Collection sudah diatur dengan autentikasi otomatis. Cukup:

1. **Check Server Status** - Test koneksi server
2. **POST Create Todo** - Buat todo baru (otomatis save ID untuk test berikutnya)
3. **GET All Todos** - Lihat semua todo
4. **GET Detail Todo** - Lihat detail todo (gunakan ID dari step 2)
5. **PUT Update Todo** - Update todo
6. **DELETE Todo** - Hapus todo

### 4. Run Collection (Otomatis)

Klik tombol **Run** di Collection untuk menjalankan semua request secara berurutan.

## 🔒 Cara Kerja Autentikasi

1. User login melalui Supabase Auth (frontend/external)
2. Supabase mengembalikan `access_token`
3. Client mengirim request dengan header:
   ```
   Authorization: Bearer <access_token>
   ```
4. Backend memverifikasi token menggunakan `supabase.auth.getUser(token)`
5. Jika valid, request dilanjutkan dengan `user_id` tersimpan di `req.userId`
6. Setiap query ke database otomatis filter berdasarkan `user_id`

## 🔍 Troubleshooting

### Error: Missing Supabase environment variables
- Pastikan file `.env` sudah dibuat dan berisi kredensial yang benar
- Restart server setelah mengubah `.env`

### Error: 401 Unauthorized
- Pastikan token valid dan belum expired
- Token Supabase biasanya valid selama 1 jam
- Lakukan login ulang untuk mendapat token baru

### Error: Todo not found
- Pastikan ID todo yang diakses benar
- Todo hanya bisa diakses oleh user yang membuatnya

### Port 4000 sudah digunakan
- Ubah PORT di file `.env`
- Atau matikan aplikasi lain yang menggunakan port 4000

## 📝 Notes

- Token Supabase memiliki expiry time (default 1 jam)
- Service role key memiliki akses penuh ke database, jangan expose ke client
- Gunakan Row Level Security (RLS) di Supabase untuk keamanan tambahan
- File `.env` tidak di-commit ke git (sudah ada di `.gitignore`)

## 📄 License

ISC

---

**Dibuat dengan ❤️ menggunakan Express.js dan Supabase**
