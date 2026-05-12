import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Chatbot from "../components/Chatbot";

function Dashboard() {
  const [stats, setStats] = useState({
    totalAssets: 0,
    availableAssets: 0,
    assignedAssets: 0,
    maintenanceAssets: 0,
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/assets/stats");
        setStats(res.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load stats");
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          backgroundColor: "#fff",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div>
            <h1 style={{ margin: 0, color: "#1f2937" }}>Dashboard</h1>
            <p style={{ margin: "8px 0 0", color: "#6b7280" }}>
              Welcome{user?.name ? `, ${user.name}` : ""}
            </p>
          </div>

          <button
            onClick={handleLogout}
            style={{
              padding: "10px 16px",
              backgroundColor: "#dc2626",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={() => navigate("/assets")}
            style={navBtnBlue}
          >
            View Assets
          </button>

          {isAdmin && (
            <button
              onClick={() => navigate("/users")}
              style={navBtnGray}
            >
              View Users
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => navigate("/add-asset")}
              style={navBtnGreen}
            >
              Add Asset
            </button>
          )}
        </div>
        <div style={{ marginTop: "30px" }}>
           <Chatbot />
        </div>

        {message && (
          <p
            style={{
              backgroundColor: "#fee2e2",
              color: "#991b1b",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          >
            {message}
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          <div style={cardStyle}>
            <h3>Total Assets</h3>
            <p style={cardValue}>{stats.totalAssets}</p>
          </div>

          <div style={cardStyle}>
            <h3>Available Assets</h3>
            <p style={cardValue}>{stats.availableAssets}</p>
          </div>

          <div style={cardStyle}>
            <h3>Assigned Assets</h3>
            <p style={cardValue}>{stats.assignedAssets}</p>
          </div>

          <div style={cardStyle}>
            <h3>Maintenance Assets</h3>
            <p style={cardValue}>{stats.maintenanceAssets}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: "12px",
  padding: "20px",
  backgroundColor: "#f9fafb",
};

const cardValue = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#111827",
  marginTop: "10px",
};

const navBtnBlue = {
  padding: "10px 16px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const navBtnGray = {
  padding: "10px 16px",
  backgroundColor: "#6b7280",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const navBtnGreen = {
  padding: "10px 16px",
  backgroundColor: "#059669",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Dashboard;