# Asset Management System with Role-Based Chatbot

This is a full-stack Asset Management System built using the MERN stack. The project allows organizations to manage assets, track asset status, assign assets to users, and interact with asset data using a role-based chatbot.

## Project Overview

The system supports two types of users:

- Admin
- Normal User

Admins can manage assets and users, while normal users can view available assets and their assigned assets. The chatbot helps users retrieve asset information using simple text queries.

## Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt.js
- LangChain
- Groq LLM

## Main Features

- User registration and login
- JWT-based authentication
- Role-based authorization
- Admin and user access control
- Asset creation, update, listing, and management
- Asset status tracking
- User management
- Floating chatbot UI
- Separate chat history per user
- MongoDB-connected chatbot responses
- LLM fallback for natural-language questions

## Asset Status Types

Assets can have statuses such as:

- Available
- Assigned
- Maintenance

These statuses help track asset availability and assignment.

## Chatbot Features

The chatbot is integrated as a floating icon at the bottom-right of the application.

Users can ask questions like:

```text
available assets
assigned assets
my assets
total assets
maintenance assets
total users
```

The chatbot works in two ways:

1. Asset-related queries are processed using backend logic and MongoDB queries.
2. General natural-language questions are handled using an LLM through LangChain and Groq.

## Role-Based Chatbot Access

### Admin can ask:

- total assets
- available assets
- assigned assets
- maintenance assets
- total users
- my assets

### Normal user can ask:

- available assets
- assigned assets
- my assets

Admin-only information is restricted for normal users.

## Project Structure

```text
Asset-Management/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
```

## Backend Flow

```text
Request → Route → Middleware → Controller → Model/Database → Response
```

Example chatbot flow:

```text
Chat UI → /api/chatbot → JWT verification → Role check → MongoDB query / LLM fallback → Response → Chat UI
```

## Authentication Flow

1. User logs in with email and password.
2. Backend verifies credentials.
3. Backend generates a JWT token.
4. Frontend stores the token in localStorage.
5. Token is sent with protected requests.
6. Backend verifies the token using middleware.

## Backend Setup

### 1. Go to Backend folder

```bash
cd Backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

### 4. Start backend server

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

### 1. Go to Frontend folder

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start frontend server

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Environment Variables

Do not share real environment values publicly.

Example `.env` format:

```env
PORT=5000
MONGO_URI=xxxxx
JWT_SECRET=xxxxx
GROQ_API_KEY=xxxxx
```

## Database

The project uses MongoDB Atlas.

Main collections:

### Users Collection

Stores user details such as:

```text
name
email
password
role
```

### Assets Collection

Stores asset details such as:

```text
name
category
serialNumber
purchaseDate
status
assignedTo
location
createdBy
```

## API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Assets

```text
GET    /api/assets
POST   /api/assets
PUT    /api/assets/:id
DELETE /api/assets/:id
```

### Users

```text
GET /api/users
```

### Chatbot

```text
POST /api/chatbot
```

## Security

The project uses:

- JWT authentication
- Protected routes
- Role-based access
- Password hashing
- Environment variables for secrets

Do not commit:

```text
.env
node_modules/
```

## Screenshots
<img width="1902" height="994" alt="image" src="https://github.com/user-attachments/assets/d6021e33-8aa4-40ab-b531-c8212dea49f1" />
<img width="1899" height="988" alt="image" src="https://github.com/user-attachments/assets/c1d9aed6-bdeb-40e7-9ac2-9f607d1c3542" />
<img width="1916" height="994" alt="image" src="https://github.com/user-attachments/assets/13b1ff71-5588-4045-8876-a14d064c2955" />
<img width="1919" height="988" alt="image" src="https://github.com/user-attachments/assets/09cda03e-c4aa-4776-a11c-f756e39c50f7" />
<img width="1900" height="988" alt="image" src="https://github.com/user-attachments/assets/a6cd3d1d-855e-4b74-9bdd-8d0e5dc9788d" />


## Project Summary

This project demonstrates a secure full-stack asset management system with authentication, role-based access control, MongoDB integration, and a chatbot interface that helps users interact with asset data efficiently.
