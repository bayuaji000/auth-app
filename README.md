# auth-app

# 🔐 Authentication System with Express + MySQL

A secure and modern authentication system built with Express.js and MySQL, featuring user registration, login, JWT-based session management, and protected routes.

![Auth System](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-blue?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.x-orange?logo=mysql)
![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)

## Screenshot
<div style="display: flex; justify-content: center; gap: 10px;">
  <img width="350" alt="desktop-register" src="https://github.com/user-attachments/assets/def4d116-efbb-4b4e-adc6-b20933161e48" />
  <img width="350" alt="desktop-login" src="https://github.com/user-attachments/assets/7450be8a-3984-4a8c-b148-9afa45cb0006" />
  <img width="350" alt="desktop-dashboard" src="https://github.com/user-attachments/assets/38ceaddf-a330-4195-bfd3-83fce8148bfc" />
</div>
<div style="display: flex; justify-content: center; gap: 10px;">
  <img width="200" alt="mobile-register" src="https://github.com/user-attachments/assets/c52bc11b-5a9e-4ca3-a744-75138a69fa31" />
  <img width="200" alt="mobile-login" src="https://github.com/user-attachments/assets/76c10185-1f14-43e3-a29a-020b5785d665" />
  <img width="200" alt="mobile-dashboard" src="https://github.com/user-attachments/assets/1bfbc989-f26b-4131-a22d-c48a05e3d8bd" />
</div>




## 📋 Table of Contents
- [Tech Stack](#-tech-stack)
- [Architecture Overview](#-architecture-overview)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Features](#-features)
- [Security](#-security)

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database management system
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT token generation and verification
- **mysql2** - MySQL database driver
- **cors** - Cross-Origin Resource Sharing
- **cookie-parser** - Cookie parsing middleware

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client

---

### Frontend Layer
- Built with React and Vite for fast development
- Uses Tailwind CSS for responsive, modern UI
- Implements context API for global state management
- Handles authentication flows (login, register, logout)
- Protected routes prevent unauthorized access

### Backend Layer
- RESTful API endpoints for authentication
- JWT-based session management with HTTP-only cookies
- Input validation and error handling
- Rate limiting for security
- MySQL database integration with connection pooling

### Database Layer
- MySQL relational database
- Users table with email, username, and hashed password
- Unique email constraint prevents duplicate registrations
- Secure password storage using bcrypt hashing

---

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** v18+ installed
- **npm** or **yarn** package manager
- **MySQL** server running locally or remotely
- Basic knowledge of terminal/command line

---
### 1. Clone the repository
```bash
git clone https://github.com/your-username/auth-app.git
cd auth-app
```


### 2. Set up the backend
```bash
cd backend
npm install
```
### 3. Set up the frontend
```bash
cd ../frontend
npm install
```
---
✨ Features
### Security Features
🔒 Password hashing with bcrypt (salt rounds: 10)
🔒 HTTP-only, secure cookies for token storage
🔒 CORS protection with origin validation
🔒 Rate limiting to prevent brute force attacks
🔒 Input validation and sanitization

## User Experience
🎨 Modern, responsive UI with dark/light mode support
👁️ Password visibility toggle
✅ Real-time form validation
🔄 Loading states during API calls
📱 Mobile-responsive design
🛡️ Security Best Practices

### Password Security
Passwords are never stored in plain text
bcrypt hashing with salt rounds = 10
Minimum password length: 6 characters

### Token Security
JWT tokens stored in HTTP-only cookies
Tokens include user ID and email claims
Token expiration: 7 days
Secure cookie flags enabled in production

### Database Security
Prepared statements prevent SQL injection
Connection pooling for efficient resource usage
Environment variables for sensitive credentials

### API Security
Rate limiting on authentication endpoints
Input validation on all endpoints
Proper error handling without exposing sensitive information
