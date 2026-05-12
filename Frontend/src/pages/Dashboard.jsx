import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
// import Chatbot from "../components/Chatbot";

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
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        {/* TOP NAVBAR */}
        <div style={styles.topBar}>
          <div>
            <h1 style={styles.title}>Asset Management Dashboard</h1>

            <p style={styles.subtitle}>
              Welcome back{user?.name ? `, ${user.name}` : ""}
            </p>
          </div>

          <div style={styles.topActions}>
            <div style={styles.roleBadge}>
              {isAdmin ? "Admin Access" : "User Access"}
            </div>

            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </div>

        {/* HERO SECTION */}
        <div style={styles.heroCard}>
          <div>
            <p style={styles.heroSmall}>AI ENABLED ASSET SYSTEM</p>

            <h2 style={styles.heroTitle}>
              Smart Asset Monitoring & Management
            </h2>

            <p style={styles.heroText}>
              Manage organization assets, assignments, maintenance status, and
              interact with the intelligent chatbot assistant in real-time.
            </p>

            <div style={styles.buttonGroup}>
              <button
                onClick={() => navigate("/assets")}
                style={styles.primaryBtn}
              >
                📦 View Assets
              </button>

              {isAdmin && (
                <button
                  onClick={() => navigate("/add-asset")}
                  style={styles.greenBtn}
                >
                  ➕ Add Asset
                </button>
              )}

              {isAdmin && (
                <button
                  onClick={() => navigate("/users")}
                  style={styles.grayBtn}
                >
                  👥 View Users
                </button>
              )}
            </div>
          </div>

          <div style={styles.heroIconContainer}>
            <div style={styles.heroIcon}>💼</div>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {message && (
          <div style={styles.errorBox}>
            {message}
          </div>
        )}

        {/* STATS GRID */}
        <div style={styles.statsGrid}>
          <div style={styles.cardBlue}>
            <div style={styles.cardIcon}>📦</div>

            <div>
              <p style={styles.cardLabel}>Total Assets</p>
              <h2 style={styles.cardValue}>{stats.totalAssets}</h2>
            </div>
          </div>

          <div style={styles.cardCyan}>
            <div style={styles.cardIcon}>✅</div>

            <div>
              <p style={styles.cardLabel}>Available Assets</p>
              <h2 style={styles.cardValue}>{stats.availableAssets}</h2>
            </div>
          </div>

          <div style={styles.cardOrange}>
            <div style={styles.cardIcon}>📋</div>

            <div>
              <p style={styles.cardLabel}>Assigned Assets</p>
              <h2 style={styles.cardValue}>{stats.assignedAssets}</h2>
            </div>
          </div>

          <div style={styles.cardRed}>
            <div style={styles.cardIcon}>🛠️</div>

            <div>
              <p style={styles.cardLabel}>Maintenance Assets</p>
              <h2 style={styles.cardValue}>{stats.maintenanceAssets}</h2>
            </div>
          </div>
        </div>

        {/* QUICK INFO */}
        <div style={styles.infoSection}>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>🔐 Security</h3>

            <p style={styles.infoText}>
              JWT-based authentication with role-based access control for admin
              and users.
            </p>
          </div>

          {/* <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>🤖 Chatbot Assistant</h3>

            <p style={styles.infoText}>
              Integrated AI-powered chatbot with MongoDB-backed responses and
              LLM support.
            </p>
          </div> */}

          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>📊 Monitoring</h3>

            <p style={styles.infoText}>
              Track asset availability, assignment status, and maintenance in
              real-time.
            </p>
          </div>
        </div>
      </div>

      
    </div>
  );
}

const glassCard = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.1)",
  backdropFilter: "blur(18px)",
  borderRadius: "24px",
};

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top left, #1d4ed8 0, transparent 25%), radial-gradient(circle at bottom right, #06b6d4 0, transparent 25%), linear-gradient(135deg, #020617 0%, #0f172a 50%, #111827 100%)",
    padding: "40px",
    position: "relative",
    overflow: "hidden",
    color: "#fff",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom right, rgba(255,255,255,0.02), transparent)",
  },

  container: {
    position: "relative",
    zIndex: 2,
    maxWidth: "1400px",
    margin: "0 auto",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },

  title: {
    margin: 0,
    fontSize: "40px",
    fontWeight: "800",
  },

  subtitle: {
    color: "#cbd5e1",
    marginTop: "10px",
    fontSize: "17px",
  },

  topActions: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  roleBadge: {
    padding: "10px 18px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.1)",
    color: "#e2e8f0",
    fontWeight: "700",
    border: "1px solid rgba(255,255,255,0.12)",
  },

  logoutBtn: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #dc2626, #ef4444)",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },

  heroCard: {
    ...glassCard,
    padding: "40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "30px",
    marginBottom: "34px",
  },

  heroSmall: {
    color: "#93c5fd",
    fontWeight: "700",
    letterSpacing: "1px",
    marginBottom: "10px",
  },

  heroTitle: {
    fontSize: "42px",
    margin: "0 0 16px",
    lineHeight: "1.1",
  },

  heroText: {
    color: "#cbd5e1",
    lineHeight: "1.8",
    maxWidth: "760px",
    fontSize: "17px",
  },

  heroIconContainer: {
    minWidth: "180px",
    height: "180px",
    borderRadius: "30px",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.12)",
  },

  heroIcon: {
    fontSize: "80px",
  },

  buttonGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    marginTop: "28px",
  },

  primaryBtn: {
    padding: "14px 22px",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
    color: "#fff",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 12px 25px rgba(37,99,235,0.35)",
  },

  greenBtn: {
    padding: "14px 22px",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #059669, #10b981)",
    color: "#fff",
    fontWeight: "800",
    cursor: "pointer",
  },

  grayBtn: {
    padding: "14px 22px",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #475569, #64748b)",
    color: "#fff",
    fontWeight: "800",
    cursor: "pointer",
  },

  errorBox: {
    background: "rgba(239,68,68,0.15)",
    border: "1px solid rgba(239,68,68,0.25)",
    padding: "14px",
    borderRadius: "16px",
    marginBottom: "24px",
    color: "#fecaca",
    fontWeight: "600",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
    marginBottom: "34px",
  },

  cardBlue: {
    ...glassCard,
    padding: "28px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  cardCyan: {
    ...glassCard,
    padding: "28px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  cardOrange: {
    ...glassCard,
    padding: "28px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  cardRed: {
    ...glassCard,
    padding: "28px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  cardIcon: {
    width: "72px",
    height: "72px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "32px",
  },

  cardLabel: {
    color: "#cbd5e1",
    marginBottom: "10px",
    fontSize: "15px",
  },

  cardValue: {
    margin: 0,
    fontSize: "42px",
    fontWeight: "800",
  },

  infoSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },

  infoCard: {
    ...glassCard,
    padding: "26px",
  },

  infoTitle: {
    marginTop: 0,
    marginBottom: "14px",
    fontSize: "22px",
  },

  infoText: {
    color: "#cbd5e1",
    lineHeight: "1.7",
  },
};

export default Dashboard;