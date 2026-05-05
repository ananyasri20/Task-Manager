# 🚀 Team Task Manager (MERN Stack)

A full-stack Team Task Manager application built using the MERN stack (MongoDB, Express.js, React, Node.js). This app allows teams to manage projects, assign tasks, and track progress with role-based access.

---

## 📌 Features

* 🔐 User Authentication (JWT-based login/register)
* 👥 Role-based access (Admin / Member)
* 📁 Project creation and management
* ✅ Task creation, assignment, and tracking
* 📊 Dashboard for tasks overview
* 🌐 RESTful API backend
* ⚡ Responsive frontend using React

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt for password hashing

---

## 📂 Project Structure

```
project-root/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   └── pages/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/ananyasri20/Task-Manager.git
cd team-task-manager
```

### 2️⃣ Setup Backend

```
cd backend
npm install
```

Create a `.env` file in backend:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

---

## 🔌 API Endpoints

### Auth

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

### Users

* `GET /api/users` → Get all users (Admin only)

### Projects

* `POST /api/projects` → Create project
* `GET /api/projects` → Get all projects

### Tasks

* `POST /api/tasks` → Create task
* `GET /api/tasks` → Get tasks
* `PUT /api/tasks/:id` → Update task

---

## 🧪 Testing APIs

Use tools like Thunder Client or Postman:

1. Register a user
2. Login to get token
3. Add token in headers:

```
Authorization: Bearer <token>
```

---

## 🚀 Deployment (Railway)

### Backend Deployment

1. Push code to GitHub
2. Go to Railway
3. Create new project → Deploy from GitHub
4. Add environment variables
5. Deploy

### Frontend Deployment

* Use Vercel / Netlify
* Update API base URL to deployed backend

---

## ⚠️ Common Issues

*  "Cannot GET /api/users" → Route not defined or wrong method
* "No token" → Missing Authorization header
* CORS error → Enable CORS in backend

---



---

##  Contributing

Feel free to fork this repository and submit pull requests.

---

##  License

This project is licensed under the MIT License.

---

##  Author

Developed by *Ananya Srivastava*
