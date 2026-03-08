# 🚀 Deployment Guide: Smart Task Manager

This guide walks you through deploying your application to production.

## 🔙 Backend Deployment (Render/Railway/Fly.io)

Since the backend is a Java Spring Boot application, you'll need a host that supports Docker or JAR files.

### 1. Database Setup
- Provision a managed **PostgreSQL** or **MySQL** database (e.g., Supabase, Heroku Postgres, or Render PostGres).
- Note down the **JDBC URL**, **Username**, and **Password**.

### 2. Configure Environment Variables
On your backend host, set the following environment variables:

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `SPRING_DATASOURCE_URL` | DB Connection URL | `jdbc:postgresql://host:5432/db` |
| `SPRING_DATASOURCE_USERNAME` | DB Username | `your_user` |
| `SPRING_DATASOURCE_PASSWORD` | DB Password | `your_password` |
| `SPRING_DATASOURCE_DRIVER` | JDBC Driver | `org.postgresql.Driver` |
| `SPRING_JPA_DIALECT` | Hibernate Dialect | `org.hibernate.dialect.PostgreSQLDialect` |
| `JWT_SECRET` | A long, random string | `your-very-long-random-secret-key` |
| `APP_FRONTEND_URL` | Your Netlify URL | `https://your-app.netlify.app` |

---

## 🔜 Frontend Deployment (Netlify)

### 1. Build Command
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`

### 2. Configure Environment Variables
In the Netlify dashboard (**Site settings > Build & deploy > Environment**), add:

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Your Backend API URL | `https://your-backend.onrender.com/api` |

### 3. Automatic Redirects
I have already added a `netlify.toml` file to your project. Netlify will automatically detect this and handle React Router paths correctly.

---

## ✅ Deployment Checklist

1. [ ] Deploy the database.
2. [ ] Deploy the backend and set environment variables.
3. [ ] Verify backend is healthy (e.g., access `https://your-backend.onrender.com/api/auth/signin`).
4. [ ] Deploy the frontend on Netlify and set `VITE_API_BASE_URL`.
5. [ ] Open your Netlify URL and try to sign up!
