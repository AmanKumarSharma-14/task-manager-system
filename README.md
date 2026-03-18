# 🚀 Task Management System

## 📌 Features
- User Registration & Login (JWT Authentication)
- Create Tasks
- View Tasks
- Delete Tasks
- Protected Routes

## 🛠 Tech Stack
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite

## ⚙️ Setup Instructions

```bash
git clone https://github.com/AmanKumarSharma-14/task-manager-system.git
cd task-manager-system/backend
npm install
npx prisma migrate dev
npx ts-node-dev src/index.ts

## 🔑 Example API Usage

### Register
POST /auth/register

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}


---

## ✅ 3. Add Status Badge (optional but cool 😎)

```md
## 🎯 Status
✅ Backend Completed  
🚧 Frontend Pending
