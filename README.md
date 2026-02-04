# auth-app

# 🔐 Authentication System with Express + MySQL

A secure and modern authentication system built with Express.js and MySQL, featuring user registration, login, JWT-based session management, and protected routes.

![Auth System](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-blue?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.x-orange?logo=mysql)
![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)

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

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/auth-app.git
cd auth-app

## 🏗️ Architecture Overview
