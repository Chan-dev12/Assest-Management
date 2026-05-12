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
    const confirmDelete = window.confirm("Are you sure you want to delete this asset?");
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

      const userList = users.map((u) => `${u._id} - ${u.name}`).join("\n");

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
          maxWidth: "1200px",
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
          <h1 style={{ margin: 0, color: "#1f2937" }}>Assets Management</h1>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {isAdmin && (
              <button
                onClick={() => navigate("/add-asset")}
                style={{
                  padding: "10px 16px",
                  backgroundColor: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Add Asset
              </button>
            )}

            <button
              onClick={() => navigate("/dashboard")}
              style={{
                padding: "10px 16px",
                backgroundColor: "#6b7280",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Back to Dashboard
            </button>
          </div>
        </div>

        {message && (
          <p
            style={{
              backgroundColor: "#e0f2fe",
              color: "#075985",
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
            display: "flex",
            gap: "15px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search by asset name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "10px",
              width: "250px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Assigned">Assigned</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <option value="All">All Categories</option>
            <option value="IT Asset">IT Asset</option>
            <option value="Office Equipment">Office Equipment</option>
            <option value="Software License">Software License</option>
          </select>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#fff",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f3f4f6" }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Serial Number</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Assigned To</th>
                {isAdmin && <th style={thStyle}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <tr key={asset._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={tdStyle}>{asset.name}</td>
                    <td style={tdStyle}>{asset.category}</td>
                    <td style={tdStyle}>{asset.serialNumber || "-"}</td>
                    <td style={tdStyle}>{asset.status}</td>
                    <td style={tdStyle}>{asset.location || "-"}</td>
                    <td style={tdStyle}>
                      {asset.assignedTo ? asset.assignedTo.name : "Not Assigned"}
                    </td>

                    {isAdmin && (
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <button
                            onClick={() => navigate(`/edit-asset/${asset._id}`)}
                            style={editBtn}
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(asset._id)}
                            style={deleteBtn}
                          >
                            Delete
                          </button>

                          <button
                            onClick={() => handleAssign(asset._id)}
                            style={assignBtn}
                          >
                            Assign
                          </button>

                          <button
                            onClick={() => handleUnassign(asset._id)}
                            style={unassignBtn}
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
                    style={{ padding: "20px", textAlign: "center" }}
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
  );
}

const thStyle = {
  padding: "12px",
  textAlign: "left",
  borderBottom: "1px solid #d1d5db",
  color: "#374151",
};

const tdStyle = {
  padding: "12px",
  textAlign: "left",
};

const editBtn = {
  padding: "8px 12px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "8px 12px",
  backgroundColor: "#dc2626",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const assignBtn = {
  padding: "8px 12px",
  backgroundColor: "#059669",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const unassignBtn = {
  padding: "8px 12px",
  backgroundColor: "#d97706",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Assets;