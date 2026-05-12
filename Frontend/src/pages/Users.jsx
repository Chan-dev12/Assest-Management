import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [assets, setAssets] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, assetsRes] = await Promise.all([
          API.get("/users"),
          API.get("/assets"),
        ]);

        setUsers(usersRes.data);
        setAssets(assetsRes.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load users");
      }
    };

    fetchData();
  }, []);

  const getAssignedCount = (userId) => {
    return assets.filter(
      (asset) =>
        asset.assignedTo &&
        (asset.assignedTo._id === userId || asset.assignedTo === userId)
    ).length;
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <p style={styles.smallText}>USER MANAGEMENT</p>
            <h1 style={styles.title}>Users</h1>
            <p style={styles.subtitle}>
              View users, roles, and how many assets are assigned to each user.
            </p>
          </div>

          <button onClick={() => navigate("/dashboard")} style={styles.backBtn}>
            ⬅ Dashboard
          </button>
        </div>

        {message && <div style={styles.errorBox}>{message}</div>}

        <div style={styles.summaryGrid}>
          <div style={styles.summaryCard}>
            <div style={styles.summaryIcon}>👥</div>
            <div>
              <p style={styles.summaryLabel}>Total Users</p>
              <h2 style={styles.summaryValue}>{users.length}</h2>
            </div>
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryIcon}>🛡️</div>
            <div>
              <p style={styles.summaryLabel}>Admins</p>
              <h2 style={styles.summaryValue}>
                {users.filter((user) => user.role === "admin").length}
              </h2>
            </div>
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryIcon}>📦</div>
            <div>
              <p style={styles.summaryLabel}>Assigned Assets</p>
              <h2 style={styles.summaryValue}>
                {assets.filter((asset) => asset.assignedTo).length}
              </h2>
            </div>
          </div>
        </div>

        <div style={styles.tableCard}>
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHead}>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Role</th>
                  <th style={styles.th}>Assigned Assets</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user._id} style={styles.row}>
                      <td style={styles.td}>
                        <div style={styles.userName}>
                          <span style={styles.avatar}>
                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                          </span>
                          {user.name}
                        </div>
                      </td>

                      <td style={styles.td}>{user.email}</td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.roleBadge,
                            background:
                              user.role === "admin"
                                ? "rgba(37,99,235,0.2)"
                                : "rgba(16,185,129,0.18)",
                            color:
                              user.role === "admin" ? "#60a5fa" : "#34d399",
                          }}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <span style={styles.countBadge}>
                          {getAssignedCount(user._id)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={styles.emptyRow}>
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const glass = {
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
    color: "#fff",
    position: "relative",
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
    maxWidth: "1300px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },

  smallText: {
    color: "#93c5fd",
    letterSpacing: "1px",
    fontWeight: "800",
    marginBottom: "8px",
  },

  title: {
    margin: 0,
    fontSize: "42px",
    fontWeight: "800",
  },

  subtitle: {
    color: "#cbd5e1",
    marginTop: "10px",
    lineHeight: "1.7",
  },

  backBtn: {
    padding: "14px 20px",
    borderRadius: "14px",
    border: "none",
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    fontWeight: "800",
    cursor: "pointer",
  },

  errorBox: {
    ...glass,
    padding: "16px",
    marginBottom: "24px",
    color: "#fecaca",
    background: "rgba(239,68,68,0.15)",
    border: "1px solid rgba(239,68,68,0.25)",
    fontWeight: "700",
  },

  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "22px",
    marginBottom: "28px",
  },

  summaryCard: {
    ...glass,
    padding: "26px",
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  summaryIcon: {
    width: "64px",
    height: "64px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "30px",
  },

  summaryLabel: {
    margin: 0,
    color: "#cbd5e1",
    fontWeight: "700",
  },

  summaryValue: {
    margin: "8px 0 0",
    fontSize: "34px",
    fontWeight: "800",
  },

  tableCard: {
    ...glass,
    padding: "22px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  tableHead: {
    background: "rgba(255,255,255,0.05)",
  },

  th: {
    padding: "18px",
    textAlign: "left",
    color: "#cbd5e1",
    fontWeight: "800",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },

  row: {
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },

  td: {
    padding: "18px",
    color: "#f8fafc",
  },

  userName: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: "800",
  },

  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "800",
  },

  roleBadge: {
    padding: "8px 14px",
    borderRadius: "999px",
    fontWeight: "800",
    fontSize: "13px",
    textTransform: "capitalize",
  },

  countBadge: {
    padding: "8px 14px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.1)",
    color: "#e2e8f0",
    fontWeight: "800",
  },

  emptyRow: {
    textAlign: "center",
    padding: "30px",
    color: "#cbd5e1",
  },
};

export default Users;