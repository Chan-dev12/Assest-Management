import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Assets from "./pages/Assets";
import AddAsset from "./pages/AddAsset";
import EditAsset from "./pages/EditAsset";
import Users from "./pages/Users";
import ProtectedRoute from "./components/ProtectedRoute";
import Chatbot from "./components/Chatbot";

function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assets"
          element={
            <ProtectedRoute>
              <Assets />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-asset"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AddAsset />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-asset/:id"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <EditAsset />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Users />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
      </Routes>

      <Chatbot />
    </BrowserRouter>
  );
}

export default App;