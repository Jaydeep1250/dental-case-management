# 🦷 DentalLab Pro — Dental Case Management System

> A production-ready, full-stack web application for dental laboratories to manage treatment cases from intake to delivery.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Local Setup (Without Docker)](#-local-setup-without-docker)
- [Docker Setup](#-docker-setup)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Available Scripts](#-available-scripts)
- [Future Improvements](#-future-improvements)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **JWT Authentication** | Register, login, token refresh, protected routes |
| 📁 **Case CRUD** | Create, view, edit, delete dental cases with full validation |
| 🔍 **Advanced Filtering** | Search by patient/dentist, filter by status, sort by date |
| 📄 **Server-Side Pagination** | Efficient querying for large datasets |
| 📊 **Dashboard Stats** | Real-time counts via MongoDB aggregation pipeline |
| ⚠️ **Overdue Detection** | Cases past due date are visually highlighted in red |
| 📱 **Responsive UI** | Fully responsive across mobile, tablet, and desktop |
| 🛡️ **Security Hardened** | Helmet, CORS, rate limiting, bcrypt, env-based secrets |
| 🐳 **Docker Ready** | Full Compose setup — MongoDB + Backend + Frontend in one command |

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 18+ with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB 7 + Mongoose ODM
- **Auth**: JWT (`jsonwebtoken`) + `bcryptjs`
- **Security**: `helmet`, `cors`, `express-rate-limit`
- **Validation**: `express-validator`
- **Logging**: `morgan`

### Frontend
- **UI Framework**: React 18 + TypeScript (Vite)
- **Component Library**: Material UI (MUI v5)
- **State / Data Fetching**: TanStack Query (React Query v5)
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios

### DevOps
- **Containerisation**: Docker + Docker Compose
- **Production Web Server**: Nginx (frontend)

---

## 📁 Project Structure

```
dental-case-management/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection, env validation
│   │   ├── controllers/     # Route handlers (thin layer)
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data-access layer (Mongoose queries)
│   │   ├── models/          # Mongoose schemas & models
│   │   ├── routes/          # Express routers
│   │   ├── middleware/      # Auth guard, error handler, validator
│   │   ├── validations/     # express-validator rule chains
│   │   ├── utils/           # JWT helpers, API response wrappers
│   │   ├── types/           # Shared TypeScript interfaces
│   │   └── server.ts        # Application entry point
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios instance + typed API methods
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # AuthContext (token + user state)
│   │   ├── hooks/           # React Query hooks (useCases, useDashboard …)
│   │   ├── layouts/         # MainLayout — sidebar + AppBar
│   │   ├── pages/           # Login, Register, Dashboard, Cases
│   │   ├── routes/          # AppRouter, ProtectedRoute
│   │   ├── types/           # Shared TypeScript interfaces
│   │   └── utils/           # Zod schemas, date formatters
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   └── vite.config.ts
│
├── docker-compose.yml
├── .env.example             # Root env for Docker Compose
└── README.md
```

---

## ✅ Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 18 or higher | [nodejs.org](https://nodejs.org) |
| npm | 9 or higher | Bundled with Node |
| MongoDB | 7 (local or Atlas) | [mongodb.com](https://www.mongodb.com) |
| Docker *(optional)* | Latest | [docker.com](https://www.docker.com) |
| Git | Latest | [git-scm.com](https://git-scm.com) |

---

## 🚀 Local Setup (Without Docker)

### 1. Clone the repository

```bash
git clone https://github.com/Jaydeep1250/dental-case-management.git
cd dental-case-management
```

### 2. Set up the Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

Open `backend/.env` and fill in your values (see [Environment Variables](#-environment-variables)):

```bash
# Start the development server (hot-reload via nodemon)
npm run dev
```

✅ API will be available at **http://localhost:5000**

---

### 3. Set up the Frontend

Open a **new terminal tab**:

```bash
cd frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

Open `frontend/.env` and confirm `VITE_API_BASE_URL` points to your backend:

```bash
# Start the Vite dev server
npm run dev
```

✅ App will be available at **http://localhost:5173**

---

## 🐳 Docker Setup

> Spins up MongoDB, the backend API, and the frontend in **one command** — no local Node.js or MongoDB installation required.

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/dental-case-management.git
cd dental-case-management
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set a strong `JWT_SECRET` and `MONGO_ROOT_PASSWORD`.

### 3. Build and start all services

```bash
docker-compose up --build
```

Or run in the background:

```bash
docker-compose up -d --build
```

### 4. Access the application

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:3000 |
| 🔌 Backend API | http://localhost:5000 |
| 🗄️ MongoDB | localhost:27017 |

### 5. Stop the services

```bash
# Stop containers (data is preserved)
docker-compose down

# Stop containers AND wipe the database volume
docker-compose down -v
```

---

## ⚙️ Environment Variables

### `backend/.env`

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/dental_cases

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS — URL of your frontend
FRONTEND_URL=http://localhost:5173
```

### `frontend/.env`

```env
# Base URL of the backend API (no trailing slash)
VITE_API_BASE_URL=http://localhost:5000/api
```

### `.env` (root — Docker Compose only)

```env
# MongoDB root credentials for the Docker container
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=change_me_in_production

# JWT — must match the backend config
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRES_IN=15m
```

> ⚠️ **Never commit `.env` files.** They are already in `.gitignore`. Only commit `.env.example` files.

---

## 📘 API Documentation

See the full API reference in Swagger UI   -> `http://localhost:5000/api/docs`.

### Quick Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user |
| `POST` | `/api/auth/login` | ❌ | Login and receive tokens |
| `POST` | `/api/auth/logout` | ✅ | Logout and invalidate token |
| `GET` | `/api/cases` | ✅ | List cases (paginated, filterable) |
| `POST` | `/api/cases` | ✅ | Create a new dental case |
| `GET` | `/api/cases/:id` | ✅ | Get a single case by ID |
| `PUT` | `/api/cases/:id` | ✅ | Update a case |
| `DELETE` | `/api/cases/:id` | ✅ | Delete a case |
| `GET` | `/api/dashboard/stats` | ✅ | Get aggregate dashboard stats |
| `GET` | `/health` | ❌ | Health check |

**Base URL (local):** `http://localhost:5000`

**Auth header (all protected routes):**
```
Authorization: Bearer <access_token>
```

