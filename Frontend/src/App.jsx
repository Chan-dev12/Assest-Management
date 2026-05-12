import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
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

function AppContent() {
  const location = useLocation();
  const token = localStorage.getItem("token");

  const hideChatbotRoutes = ["/", "/register"];
  const showChatbot = token && !hideChatbotRoutes.includes(location.pathname);

  return (
    <>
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

      {showChatbot && <Chatbot />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
