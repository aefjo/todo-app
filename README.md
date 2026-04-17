# Product Management App

A simple fullstack CRUD application using Vue.js, Express.js, and PostgreSQL.

---

## 📦 Tech Stack

* Frontend: Vue 3 + Vite + TailwindCSS
* Backend: Express.js
* Database: PostgreSQL (Neon)

---

## ⚙️ Setup Database

1. Create a PostgreSQL database (recommended: Neon)
2. Run the SQL schema:

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔐 Environment Variables

Create `.env` file in backend folder:

```env
PORT=3000
DATABASE_URL=your_database_url_here
```

---

## 🚀 Run Backend

```bash
cd server
npm install
npm run dev
```

Backend will run on:

```
http://localhost:3000
```

---

## 🎨 Run Frontend

```bash
cd client
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /api/products     | Get all products  |
| GET    | /api/products/:id | Get product by ID |
| POST   | /api/products     | Create product    |
| PUT    | /api/products/:id | Update product    |
| DELETE | /api/products/:id | Delete product    |

---

## ✅ Features

* Create product
* Read product list
* Update product
* Delete product
* Dark mode UI

---

## 📌 Notes

* Make sure backend is running before frontend
* CORS is enabled
