# Asset Management System - Frontend

This is the frontend of the Asset Management System. It is built using React with Vite and provides the user interface for authentication, asset management, role-based pages, and chatbot interaction.

## Tech Stack

- React
- Vite
- React Router DOM
- JavaScript
- CSS
- REST API integration

## Features

- User login and registration
- Protected routes
- Role-based navigation
- Admin and user dashboards
- Asset listing and management UI
- Add asset page
- Edit asset page
- User management page for admin
- Floating chatbot icon at the bottom-right
- Separate chatbot history for each logged-in user
- JWT token sent with protected API requests

## Folder Structure

```text
Frontend/
├── src/
│   ├── components/
│   │   ├── Chatbot.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Assets.jsx
│   │   ├── AddAsset.jsx
│   │   ├── EditAsset.jsx
│   │   └── Users.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Important Files

### `App.jsx`
Handles frontend routing using React Router. It defines routes for login, register, dashboard, assets, add asset, edit asset, and users page. It also includes role-based access logic.

### `ProtectedRoute.jsx`
Checks whether the user is logged in. If there is no valid token, it redirects the user to the login page.

### `Chatbot.jsx`
Displays the chatbot as a floating icon. It sends user messages to the backend chatbot API and displays responses. It also stores separate chat history for each user.

### `services/api.js`
Stores the base Axios/API configuration used to communicate with the backend.

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Start frontend server

```bash
npm run dev
```

### 3. Open in browser

```text
http://localhost:5173
```

## Backend API Connection

The frontend communicates with the backend API running on:

```text
http://localhost:5000
```

Make sure the backend server is running before testing login, asset management, or chatbot features.

## Authentication Flow

1. User logs in using email and password.
2. Backend returns a JWT token.
3. Token is stored in `localStorage`.
4. Token is sent in protected API requests using the Authorization header.
5. User role controls access to pages and features.

## Chatbot Flow

1. User types a message in the chatbot.
2. Frontend sends the message to `/api/chatbot`.
3. JWT token is included in the request header.
4. Backend verifies the token and processes the message.
5. Response is shown in the chatbot UI.

## Available Scripts

```bash
npm run dev
```
Starts the frontend development server.

```bash
npm run build
```
Builds the frontend for production.

```bash
npm run preview
```
Previews the production build locally.

## Notes

- Do not commit `node_modules`.
- Do not store API keys or secrets in frontend code.
- The backend server must be running for API features to work.
