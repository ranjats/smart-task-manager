# 📝 Smart Task Manager

A full-stack task management application built with **Spring Boot** and **React**. Organize your work, set labels, and track your progress with a sleek, modern dashboard.

## ✨ Features

- **User Authentication**: Secure sign-up and login with JWT.
- **Task Management**: Create, view, update, and delete tasks.
- **Priority & Status**: Organize tasks by Priority (Low, Medium, High) and Status (Pending, In Progress, Completed).
- **Dashboard**: Visualize your productivity with task statistics.
- **Responsive Design**: Built with Tailwind CSS for a seamless experience on all devices.

## 🛠️ Tech Stack

### Backend
- Spring Boot 4.x
- Spring Security + JWT
- Spring Data JPA
- H2 Database (Default) / PostgreSQL (Production)
- Lombok

### Frontend
- React 19 (Vite)
- Tailwind CSS 4.0
- React Router 7
- Axios
- Lucide Icons

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- Maven (or use provided `./mvnw`)

### Local Development

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd smart-task-manager
   ```

2. **Run the Backend**:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   The API will be available at `http://localhost:8080`.

3. **Run the Frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## 🌐 Deployment

This project is configured for easy deployment:
- **Frontend**: Ready for **Netlify** (includes `netlify.toml`).
- **Backend**: Ready for **Render**, **Railway**, or **Fly.io**.

Refer to the [Deployment Guide](./deployment_guide.md) for detailed environment variable setup.

## 📂 Project Structure

- `backend/`: Spring Boot source code and configuration.
- `frontend/`: React source code and assets.
- `.gitignore`: Configured to keep your repository clean.

---
Built with ❤️ by Antigravity
