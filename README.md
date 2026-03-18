# 🚀 Task Management System (Full Stack)

A full-stack Task Management application built using **Node.js, Express, TypeScript, Prisma, and Next.js** with secure authentication and complete CRUD functionality.

---

## 📌 Features

### 🔐 Authentication
- User Registration
- User Login (JWT आधारित authentication)
- Logout
- Refresh Token
- Password hashing using bcrypt

---

### 📋 Task Management
- Create Task
- Get All Tasks (with pagination, search, filter)
- Get Task by ID
- Update Task
- Delete Task
- Toggle Task Status (complete/incomplete)

---

### 🛡️ Security
- JWT-based authentication
- Protected routes using middleware
- Secure password storage (bcrypt)

---

## 🛠️ Tech Stack

### Backend:
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite

### Frontend:
- Next.js (App Router)
- TypeScript
- Axios

---

## ⚙️ Setup Instructions

### 🔧 Backend Setup

```bash
cd backend
npm install
npx prisma migrate dev
npx ts-node-dev src/index.ts

🎨 Frontend Setup
cd frontend
npm install
npm run dev

🌐 API Endpoints
🔐 Auth Routes
POST /auth/register

POST /auth/login

POST /auth/logout

POST /auth/refresh

📋 Task Routes
GET /tasks

POST /tasks

GET /tasks/:id

PATCH /tasks/:id

DELETE /tasks/:id

PATCH /tasks/:id/toggle

📷 Example Request
Register User
{
  "email": "test@gmail.com",
  "password": "123456"
}

🎯 Project Highlights
Full-stack application (Frontend + Backend)

Clean architecture with TypeScript

RESTful API design

Authentication & authorization implemented

Scalable and modular code structure


