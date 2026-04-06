# Finance Dashboard Backend

## Overview

This project is a backend system for a finance dashboard. It supports user management, role-based access control, financial record management, and dashboard-level analytics using aggregation.

The goal of this project is to demonstrate backend architecture, API design, data handling, and access control.

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* JSON Web Token (JWT)
* Bcrypt

---

## Features

### Authentication

* Login using email and password
* JWT-based authentication
* Password hashing using bcrypt

### User Management (Admin Only)

* Create users
* View all users
* Update user role (viewer, analyst, admin)
* Update user status (active, inactive)

### Financial Records

* Create income and expense records
* View records with filtering
* Update records
* Soft delete records

### Dashboard APIs

* Total income
* Total expense
* Net balance
* Category-wise totals
* Recent activity
* Monthly trends

---

## Roles and Permissions

| Role    | Access                                     |
| ------- | ------------------------------------------ |
| Viewer  | Can view records                           |
| Analyst | Can view records and dashboard data        |
| Admin   | Full access (users and records management) |

---

## Project Structure

src/
config/
controllers/
middlewares/
models/
routes/
seed/
app.js
server.js

---

## Setup Instructions

### 1. Clone the repository

git clone <your-repo-link>
cd finance-dashboard-backend

### 2. Install dependencies

npm install

### 3. Create .env file in root directory

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

---

## Running the Project

### Start development server

npm run dev

Server will run on:
http://localhost:5000

---

## Create Admin User (Initial Setup)

Run the following command to create a default admin user:

npm run seed:admin

Default credentials:
Email: [admin@finance.com](mailto:admin@finance.com)
Password: Admin@12345

---

## API Testing Guide

Use Postman or any API client.

---

### 1. Login

POST /api/auth/login

Request Body:
{
"email": "[admin@finance.com](mailto:admin@finance.com)",
"password": "Admin@12345"
}

Response:
Returns JWT token.

---

### 2. Add Authorization Header

For all protected routes:

Authorization: Bearer YOUR_TOKEN

---

### 3. User APIs

Create User:
POST /api/users

Get All Users:
GET /api/users

Update Role:
PATCH /api/users/:id/role

Body:
{
"role": "analyst"
}

Update Status:
PATCH /api/users/:id/status

Body:
{
"status": "inactive"
}

---

### 4. Record APIs

Create Record:
POST /api/records

Body:
{
"amount": 500,
"type": "expense",
"category": "food",
"date": "2026-04-06",
"notes": "Dinner"
}

Get Records:
GET /api/records

With filters:
GET /api/records?type=expense&category=food

Update Record:
PATCH /api/records/:id

Delete Record:
DELETE /api/records/:id

---

### 5. Dashboard APIs

Summary:
GET /api/dashboard/summary

Category Totals:
GET /api/dashboard/categories

Recent Activity:
GET /api/dashboard/recent

Monthly Trends:
GET /api/dashboard/trends

---

## Important Notes

* All protected routes require a valid JWT token
* Only admin users can create, update, and delete records and users
* Soft delete is implemented for records (data is not permanently removed)
* MongoDB database is created automatically when data is inserted

---

## Assumptions

* Only authenticated users can access APIs
* Role-based access is strictly enforced
* Data validation is handled at the controller level
* No frontend is included in this project

---

## Conclusion

This project demonstrates backend development concepts including authentication, authorization, CRUD operations, and data aggregation in a structured and maintainable way.
