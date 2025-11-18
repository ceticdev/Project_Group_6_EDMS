# Employee Database Management System (EDMS) - Phase 1

This project is a full-stack Employee Database Management System built with the PERN stack (PostgreSQL, Express, React, Node.js). This first phase implements core features including user authentication and a read-only view of the employee list for admin users.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18.x)
- [PostgreSQL](https://www.postgresql.org/download/)

## Node.js Version Note
This project requires Node.js 18.x. If you're using a different version, you may encounter OpenSSL compatibility errors.

## How to Run the Application

### 1. Database Setup

a. **Create the Database:**
```sql
CREATE DATABASE edms_db;
```

b. **Seed the Database:**
Run the following command to create the tables and populate them with sample data.

```bash
psql -U <your_postgres_username> -d edms_db -f backend/seed.sql
```

### 2. Backend Setup

a. **Navigate to the backend directory:**
```bash
cd backend
```

b. **Create Environment File:**
Copy the `.env.example` file to a new `.env` file and update the `DATABASE_URL` with your PostgreSQL credentials.

```bash
cp .env.example .env
```
Your `.env` file should look like this:
```
DATABASE_URL=postgresql://<your_postgres_username>:<your_password>@localhost:5432/edms_db
PORT=5000
```

c. **Install Dependencies and Run:**
```bash
npm install
npm run dev
```
The backend server will start on `http://localhost:5000`.

### 3. Frontend Setup

a. **Navigate to the frontend directory in a new terminal:**
```bash
cd frontend
```

b. **Install Dependencies and Run:**
```bash
npm install
npm start
```
The frontend development server will open automatically in your browser at `http://localhost:3000`.

## Testing Credentials

Once the application is running, you can log in with the following admin credentials:

- **Email:** `admin@edms.com`
- **Password:** `admin123`
