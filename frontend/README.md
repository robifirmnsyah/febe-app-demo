# Todo Frontend - React + Vite + Supabase

Frontend aplikasi Todo menggunakan React, Vite, dan Supabase untuk autentikasi.

## 🚀 Fitur

- ✅ Login & Sign Up dengan Supabase Auth
- ✅ CRUD Todo (Create, Read, Update, Delete)
- ✅ Toggle status todo (done/undone)
- ✅ Real-time session management
- ✅ Responsive UI
- ✅ Docker support

## 🛠️ Teknologi

- **React 18** - UI Library
- **Vite** - Build tool
- **Supabase JS** - Authentication
- **Fetch API** - HTTP requests ke backend

## 📁 Struktur Project

```
frontend/
├── src/
│   ├── components/
│   │   ├── Auth.jsx          # Login/Signup form
│   │   ├── TodoList.jsx      # Todo list container
│   │   ├── TodoForm.jsx      # Form create todo
│   │   └── TodoItem.jsx      # Single todo item
│   ├── services/
│   │   ├── supabase.js       # Supabase client & auth
│   │   └── api.js            # Backend API calls
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/
├── index.html
├── vite.config.js
├── Dockerfile
├── nginx.conf
├── package.json
└── .env.example
```

## 🚀 Setup & Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Setup Environment Variables

Copy `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```

Edit file `.env`:
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=http://localhost:4000/api
```

**Cara mendapatkan kredensial:**
1. **VITE_SUPABASE_URL**: Supabase Dashboard → Settings → API → Project URL
2. **VITE_SUPABASE_ANON_KEY**: Supabase Dashboard → Settings → API → anon public key
3. **VITE_API_BASE_URL**: URL backend API Anda

### 3. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 4. Build untuk Production

```bash
npm run build
```

Hasil build ada di folder `dist/`

## 🐳 Menjalankan dengan Docker

### Build dan Run

```bash
# Build image
docker build -t todo-frontend .

# Run container
docker run -p 80:80 todo-frontend
```

Aplikasi akan berjalan di `http://localhost`

## 📝 Cara Penggunaan

### 1. Sign Up / Login

1. Buka aplikasi di browser
2. Masukkan email dan password
3. Klik "Sign Up" untuk registrasi atau "Login" untuk masuk

### 2. Kelola Todo

- **Tambah Todo**: Isi form di atas dan klik "Add"
- **Edit Todo**: Klik icon ✏️ pada todo
- **Tandai Selesai**: Centang checkbox
- **Hapus Todo**: Klik icon 🗑️

### 3. Logout

Klik tombol "Logout" di kanan atas

## 🔧 Konfigurasi

### Environment Variables

| Variable | Deskripsi | Required |
|----------|-----------|----------|
| VITE_SUPABASE_URL | URL project Supabase | ✅ |
| VITE_SUPABASE_ANON_KEY | Anon key dari Supabase | ✅ |
| VITE_API_BASE_URL | URL backend API | ✅ |

### Vite Config

File `vite.config.js` sudah dikonfigurasi untuk:
- Port 3000
- Hot Module Replacement (HMR)
- Polling untuk Docker

## 🎨 Komponen Utama

### Auth.jsx
Komponen untuk login dan sign up menggunakan Supabase Auth.

### TodoList.jsx
Container utama yang menampilkan daftar todo dan mengelola state.

### TodoForm.jsx
Form untuk menambahkan todo baru.

### TodoItem.jsx
Komponen untuk menampilkan dan mengedit satu todo item.

## 🔒 Autentikasi

Aplikasi menggunakan Supabase Authentication:
1. User login melalui Supabase Auth
2. Token disimpan di localStorage sebagai `supabase-session`
3. Setiap request ke backend menyertakan token di header:
   ```
   Authorization: Bearer <token>
   ```
4. Backend memverifikasi token sebelum memproses request

## 🔍 Troubleshooting

### CORS Error
Pastikan backend sudah enable CORS untuk frontend URL.

### Token Invalid
- Token expired setelah 1 jam (default Supabase)
- Logout dan login kembali untuk mendapat token baru

### API Connection Error
- Pastikan backend berjalan di port yang benar
- Cek `VITE_API_BASE_URL` di file `.env`

### Supabase Connection Error
- Cek kredensial Supabase di `.env`
- Pastikan internet connection aktif

## 📦 Build & Deploy

### Build Production

```bash
npm run build
```

Output ada di folder `dist/` yang siap di-deploy ke:
- Netlify
- Vercel
- AWS S3 + CloudFront
- Nginx
- Dan lainnya

### Preview Build

```bash
npm run preview
```

## 📄 License

ISC

---

**Dibuat dengan ❤️ menggunakan React + Vite + Supabase**
