import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Assets() {
  const [assets, setAssets] = useState([]);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const isAdmin = user?.role === "admin";

  const fetchAssets = async () => {
    try {
      const res = await API.get("/assets");
      setAssets(res.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load assets");
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this asset?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/assets/${id}`);

      setMessage("Asset deleted successfully");

      fetchAssets();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete asset");
    }
  };

  const handleAssign = async (id) => {
    try {
      const res = await API.get("/users");

      const users = res.data;

      const userList = users
        .map((u) => `${u._id} - ${u.name}`)
        .join("\n");

      const userId = window.prompt(
        "Select user by copying ID:\n\n" + userList
      );

      if (!userId) return;

      await API.put(`/assets/${id}/assign`, {
        assignedTo: userId,
      });

      setMessage("Asset assigned successfully");

      fetchAssets();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to assign asset");
    }
  };

  const handleUnassign = async (id) => {
    try {
      await API.put(`/assets/${id}/unassign`);

      setMessage("Asset unassigned successfully");

      fetchAssets();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to unassign asset");
    }
  };

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch = asset.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || asset.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || asset.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <div>
            <p style={styles.smallText}>ASSET INVENTORY</p>

            <h1 style={styles.title}>Assets Management</h1>

            <p style={styles.subtitle}>
              Manage, assign, and monitor all organizational assets.
            </p>
          </div>

          <div style={styles.headerActions}>
            {isAdmin && (
              <button
                onClick={() => navigate("/add-asset")}
                style={styles.primaryBtn}
              >
                ➕ Add Asset
              </button>
            )}

            <button
              onClick={() => navigate("/dashboard")}
              style={styles.secondaryBtn}
            >
              ⬅ Dashboard
            </button>
          </div>
        </div>

        {/* MESSAGE */}
        {message && (
          <div style={styles.messageBox}>
            {message}
          </div>
        )}

        {/* FILTERS */}
        <div style={styles.filterCard}>
          <input
            type="text"
            placeholder="🔍 Search asset name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={styles.select}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Assigned">Assigned</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={styles.select}
          >
            <option value="All">All Categories</option>
            <option value="IT Asset">IT Asset</option>
            <option value="Office Equipment">Office Equipment</option>
            <option value="Software License">Software License</option>
          </select>
        </div>

        {/* TABLE */}
        <div style={styles.tableCard}>
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHead}>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Category</th>
                  <th style={styles.th}>Serial Number</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Location</th>
                  <th style={styles.th}>Assigned To</th>

                  {isAdmin && (
                    <th style={styles.th}>Actions</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {filteredAssets.length > 0 ? (
                  filteredAssets.map((asset) => (
                    <tr key={asset._id} style={styles.row}>
                      <td style={styles.td}>
                        <div style={styles.assetName}>
                          💼 {asset.name}
                        </div>
                      </td>

                      <td style={styles.td}>
                        {asset.category}
                      </td>

                      <td style={styles.td}>
                        {asset.serialNumber || "-"}
                      </td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.statusBadge,
                            background:
                              asset.status === "Available"
                                ? "rgba(16,185,129,0.18)"
                                : asset.status === "Assigned"
                                ? "rgba(59,130,246,0.18)"
                                : "rgba(245,158,11,0.18)",

                            color:
                              asset.status === "Available"
                                ? "#10b981"
                                : asset.status === "Assigned"
                                ? "#60a5fa"
                                : "#f59e0b",
                          }}
                        >
                          {asset.status}
                        </span>
                      </td>

                      <td style={styles.td}>
                        {asset.location || "-"}
                      </td>

                      <td style={styles.td}>
                        {asset.assignedTo
                          ? asset.assignedTo.name
                          : "Not Assigned"}
                      </td>

                      {isAdmin && (
                        <td style={styles.td}>
                          <div style={styles.actionGroup}>
                            <button
                              onClick={() =>
                                navigate(`/edit-asset/${asset._id}`)
                              }
                              style={styles.editBtn}
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(asset._id)
                              }
                              style={styles.deleteBtn}
                            >
                              Delete
                            </button>

                            <button
                              onClick={() =>
                                handleAssign(asset._id)
                              }
                              style={styles.assignBtn}
                            >
                              Assign
                            </button>

                            <button
                              onClick={() =>
                                handleUnassign(asset._id)
                              }
                              style={styles.unassignBtn}
                            >
                              Unassign
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={isAdmin ? "7" : "6"}
                      style={styles.emptyRow}
                    >
                      No matching assets found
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
    maxWidth: "1450px",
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
    fontWeight: "700",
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
  },

  headerActions: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "14px 20px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },

  secondaryBtn: {
    padding: "14px 20px",
    borderRadius: "14px",
    border: "none",
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },

  messageBox: {
    ...glass,
    padding: "16px",
    marginBottom: "24px",
    color: "#dbeafe",
  },

  filterCard: {
    ...glass,
    padding: "22px",
    marginBottom: "26px",
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },

  searchInput: {
    flex: 1,
    minWidth: "260px",
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    outline: "none",
  },

  select: {
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    outline: "none",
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
    fontWeight: "700",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },

  row: {
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },

  td: {
    padding: "18px",
    color: "#f8fafc",
  },

  assetName: {
    fontWeight: "700",
  },

  statusBadge: {
    padding: "8px 14px",
    borderRadius: "999px",
    fontWeight: "700",
    fontSize: "13px",
  },

  actionGroup: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  editBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },

  deleteBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    background: "#dc2626",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },

  assignBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    background: "#059669",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },

  unassignBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    background: "#d97706",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },

  emptyRow: {
    textAlign: "center",
    padding: "30px",
    color: "#cbd5e1",
  },
};

export default Assets;