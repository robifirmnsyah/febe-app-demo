# Todo App - Full Stack (React + Express + Supabase)

Aplikasi Todo Full Stack menggunakan React (Frontend), Express.js (Backend), dan Supabase (Database & Auth).

## 📋 Fitur

- ✅ **Frontend**: React + Vite dengan UI modern
- ✅ **Backend**: Express.js REST API
- ✅ **Database**: Supabase PostgreSQL
- ✅ **Auth**: Supabase Authentication
- ✅ **Docker**: Full stack dengan Docker Compose
- ✅ **CRUD**: Create, Read, Update, Delete Todo

## 🏗️ Struktur Project

```
febe-app/
├── backend/                 # Express.js API
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml       # Orchestration
└── README.md
```

## 🚀 Quick Start

### 1. Setup Supabase

1. Buat project di [Supabase](https://supabase.com)
2. Jalankan SQL berikut di SQL Editor:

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

3. Buat user di Authentication → Users (atau via Sign Up di frontend)

### 2. Setup Environment Variables

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=4000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_JWT_SECRET=your-jwt-secret
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=http://localhost:4000/api
```

### 3. Jalankan dengan Docker Compose

Dari root project:

```bash
# Build dan jalankan semua service
docker-compose up --build

# Atau jalankan di background
docker-compose up -d --build
```

**Akses aplikasi:**
- Frontend: http://localhost
- Backend API: http://localhost:4000
- Health Check: http://localhost:4000/

### 4. Stop Aplikasi

```bash
docker-compose down

# Atau hapus juga volumes
docker-compose down -v
```

## 🔧 Development (Tanpa Docker)

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend berjalan di `http://localhost:4000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:3000`

## 📡 API Endpoints

Base URL: `http://localhost:4000/api`

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/` | Health check | ❌ |
| GET | `/api/todos` | Get all todos | ✅ |
| POST | `/api/todos` | Create todo | ✅ |
| GET | `/api/todos/:id` | Get todo by ID | ✅ |
| PUT | `/api/todos/:id` | Update todo | ✅ |
| DELETE | `/api/todos/:id` | Delete todo | ✅ |

**Authorization Header:**
```
Authorization: Bearer <supabase_access_token>
```

## 📮 Testing dengan Postman

1. Import `backend/postman_collection.json`
2. Import `backend/postman_environment.json`
3. Set `access_token` dari hasil login Supabase
4. Jalankan request

## 🐳 Docker Commands

```bash
# Build services
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart service
docker-compose restart backend

# Rebuild specific service
docker-compose up -d --build backend
```

## 🔍 Monitoring

### Check Service Health

```bash
# Backend health
curl http://localhost:4000/

# Frontend health
curl http://localhost/
```

### View Container Status

```bash
docker-compose ps
```

### Enter Container

```bash
# Backend
docker exec -it todo-backend sh

# Frontend
docker exec -it todo-frontend sh
```

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Supabase JS Client
- Fetch API
- CSS in JS

### Backend
- Node.js 18
- Express.js
- Supabase JS Server SDK
- CORS
- dotenv

### Database & Auth
- Supabase PostgreSQL
- Supabase Auth
- Row Level Security (optional)

### DevOps
- Docker
- Docker Compose
- Nginx (frontend)
- Multi-stage builds

## 📝 Cara Penggunaan

1. **Sign Up**: Buat akun baru di halaman login
2. **Login**: Masuk dengan email dan password
3. **Tambah Todo**: Isi form dan klik "Add"
4. **Edit Todo**: Klik icon ✏️
5. **Tandai Selesai**: Centang checkbox
6. **Hapus Todo**: Klik icon 🗑️
7. **Logout**: Klik tombol "Logout"

## 🔒 Security

- ✅ Token-based authentication
- ✅ User isolation (todos per user)
- ✅ Environment variables untuk credentials
- ✅ CORS configuration
- ✅ Input validation
- ⚠️ HTTPS recommended untuk production

## 🚨 Troubleshooting

### Backend tidak terhubung

```bash
docker-compose logs backend
```

Cek:
- Environment variables di `backend/.env`
- Supabase credentials valid
- Port 4000 tidak digunakan aplikasi lain

### Frontend tidak bisa akses backend

Cek:
- `VITE_API_BASE_URL` di `frontend/.env`
- Backend sudah running
- CORS enabled di backend

### Database error

- Pastikan tabel `todos` sudah dibuat di Supabase
- Cek service role key valid
- Cek network connection

### Authentication error

- Token expired (valid 1 jam), logout dan login kembali
- Cek Supabase anon key dan JWT secret
- Cek user sudah terdaftar di Supabase Auth

## 📦 Production Deployment

### Frontend

Deploy ke:
- Vercel
- Netlify
- AWS S3 + CloudFront

Update `VITE_API_BASE_URL` ke production backend URL.

### Backend

Deploy ke:
- Heroku
- Railway
- AWS EC2/ECS
- DigitalOcean

Set environment variables di platform deployment.

### Database

Supabase sudah production-ready. Pastikan:
- Enable Row Level Security (RLS)
- Backup database regular
- Monitor usage

## 🤝 Contributing

1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

ISC

## 👥 Authors

Created with ❤️ by the team

---

**Happy Coding! 🚀**
