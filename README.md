# Cosmo Travel

Cosmo Travel is a full-stack Indian travel platform built with React, Node.js, Express, and MongoDB Atlas.

---

## 📁 Project Structure

```text
cosmo-travel/
├── frontend/   # React + Vite + Tailwind CSS
└── backend/    # Express REST API + MongoDB Atlas
```

---

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend**: Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs

---

## ⚙️ Environment Variables (`backend/.env`)

Create a `.env` file inside the `backend/` directory by copying `.env.example`:

```bash
cd backend
cp .env.example .env
```

Configure the following variables in `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
```

- **`PORT`**: Server port (Default: `5000`)
- **`MONGO_URI`**: MongoDB Atlas connection string
- **`JWT_SECRET`**: Secret key used for signing JWT tokens
- **`CLIENT_URL`**: Frontend URL allowed by CORS (Default: `http://localhost:5173`)

---

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

---

## 📡 API Summary

- **Auth**: `POST /api/auth/signup`, `POST /api/auth/signin`, `GET /api/auth/me`
- **Hotels**: `GET /api/hotels` (optional `?city=`), `GET /api/hotels/:id`
- **Restaurants**: `GET /api/restaurants` (optional `?city=`), `GET /api/restaurants/:id`
