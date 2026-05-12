# Asset Management System - Backend

This is the backend of the Asset Management System. It is built using Node.js, Express, MongoDB, JWT authentication, role-based authorization, and chatbot integration with MongoDB and LLM support.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt.js
- CORS
- dotenv
- LangChain
- Groq LLM

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization for admin and user
- Asset CRUD operations
- User management APIs
- Protected API routes
- Chatbot API
- MongoDB-based chatbot responses
- LLM fallback for natural-language questions
- Admin-only chatbot responses

## Folder Structure

```text
Backend/
├── config/
│   └── db.js
├── controllers/
│   ├── assetController.js
│   ├── authController.js
│   └── chatbotController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── asset.js
│   └── User.js
├── routes/
│   ├── assetRoutes.js
│   ├── authRoutes.js
│   ├── chatbotRoutes.js
│   └── userRoutes.js
├── .env
├── package.json
└── server.js
```

## Important Files

### `server.js`
Main entry point of the backend. It initializes Express, connects MongoDB, applies middleware, registers routes, and starts the server.

### `config/db.js`
Handles MongoDB connection using Mongoose.

### `models/User.js`
Defines the user schema. It stores user details such as name, email, password, and role.

### `models/asset.js`
Defines the asset schema. It stores asset details such as name, category, serial number, status, location, and assigned user.

### `controllers/authController.js`
Handles user registration, login, password verification, and JWT token generation.

### `controllers/assetController.js`
Handles asset-related operations such as creating, reading, updating, assigning, and deleting assets.

### `controllers/chatbotController.js`
Handles chatbot messages. It processes asset-related queries, checks user role, queries MongoDB, and uses an LLM fallback for general natural-language questions.

### `middleware/authMiddleware.js`
Protects private routes by verifying the JWT token and attaching the logged-in user details to `req.user`.

### `routes/`
Defines API endpoints and connects them to controller functions.

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env` file

Create a `.env` file in the backend root folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Never share your real `.env` file publicly.

### 3. Start backend server

```bash
npm run dev
```

or

```bash
node server.js
```

### 4. Local backend URL

```text
http://localhost:5000
```

## API Routes

### Auth Routes

```text
POST /api/auth/register
POST /api/auth/login
```

### Asset Routes

```text
GET    /api/assets
POST   /api/assets
PUT    /api/assets/:id
DELETE /api/assets/:id
```

### User Routes

```text
GET /api/users
```

### Chatbot Route

```text
POST /api/chatbot
```

## Authentication Flow

1. User logs in with email and password.
2. Backend verifies credentials.
3. JWT token is generated.
4. Frontend stores token in localStorage.
5. Token is sent in API requests as:

```text
Authorization: Bearer <token>
```

6. Backend middleware verifies the token before allowing protected access.

## Role-Based Access

The system supports two roles:

- Admin
- User

Admin can manage assets and users. Normal users have limited access, mainly to view available assets and their assigned assets.

## Chatbot Logic

The chatbot supports queries like:

```text
available assets
assigned assets
my assets
total assets
maintenance assets
total users
```

Structured asset-related questions are answered using MongoDB queries. General questions are handled using an LLM fallback through LangChain and Groq.

## MongoDB Notes

- MongoDB Atlas is used as the cloud database.
- Make sure your IP address is added in Atlas Network Access.
- If the connection fails, check:
  - MongoDB URI
  - Database username/password
  - IP whitelist
  - Internet connection

## Security Notes

Do not commit:

```text
.env
node_modules/
```

Add them to `.gitignore`.

## Development SSL Note

If Groq API gives certificate errors during local development, run PowerShell with:

```powershell
$env:NODE_TLS_REJECT_UNAUTHORIZED="0"
npm run dev
```

Use this only for local development, not production.
