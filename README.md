# Full Stack Authentication & RBAC System

## Project Overview

This project is a Full Stack Authentication and Role-Based Access Control (RBAC) System developed using Spring Boot and React.

The application allows users to:

- Register
- Login
- Access role-based dashboard
- Authenticate using JWT Token
- Access protected content based on role

---

# Technologies Used

## Backend

- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven
- Swagger/OpenAPI
- Lombok
- MapStruct

## Frontend

- React
- TypeScript
- Vite
- React Router
- Axios
- React Hook Form
- TailwindCSS

## Database

- MySQL

---

# Features

- User Registration
- User Login
- JWT Authentication
- Role-Based Access Control (RBAC)
- USER Dashboard
- ADMIN Dashboard
- Protected APIs
- Swagger Documentation
- Logout Functionality

---

# Project Structure

```txt
fullstack-rbac-system
 ├── backend
 └── frontend
```

---

# Backend Setup

## Step 1

Open backend folder:

```bash
cd backend
```

## Step 2

Configure MySQL database in:

```txt
application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/auth_system
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

## Step 3

Run backend:

```bash
mvn spring-boot:run
```

Backend runs on:

```txt
http://localhost:8080
```

Swagger URL:

```txt
http://localhost:8080/swagger-ui/index.html
```

---

# Frontend Setup

## Step 1

Open frontend folder:

```bash
cd frontend
```

## Step 2

Install dependencies:

```bash
npm install
```

## Step 3

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# Database Setup

Create database in MySQL:

```sql
CREATE DATABASE auth_system;
```

---

# Screenshots

# Screenshots

## Login Page

![Login](screenshots/login.png)

---

## Register Page

![Register](screenshots/register.png)

---

## USER Dashboard

![User Dashboard](screenshots/user-dashboard.png)

---

## ADMIN Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

---

## Swagger UI

![Swagger](screenshots/swagger.png)

---

## Database Table

![Database](screenshots/database.png)

---

# Author

Payal Patil
