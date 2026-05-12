import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditAsset() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("IT Asset");
  const [serialNumber, setSerialNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [status, setStatus] = useState("Available");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const res = await API.get(`/assets/${id}`);
        const data = res.data;

        setName(data.name);
        setCategory(data.category);
        setSerialNumber(data.serialNumber || "");
        setPurchaseDate(data.purchaseDate?.split("T")[0] || "");
        setStatus(data.status);
        setLocation(data.location || "");
      } catch (error) {
        setMessage("Failed to load asset");
      }
    };

    fetchAsset();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/assets/${id}`, {
        name,
        category,
        serialNumber,
        purchaseDate,
        status,
        location,
      });

      setMessage("Asset updated successfully");

      setTimeout(() => {
        navigate("/assets");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Update failed");
    }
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
          maxWidth: "700px",
          margin: "0 auto",
          backgroundColor: "#fff",
          padding: "28px",
          borderRadius: "14px",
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
            <h1 style={{ margin: 0, color: "#1f2937" }}>Edit Asset</h1>
            <p style={{ margin: "8px 0 0", color: "#6b7280" }}>
              Update the asset details below
            </p>
          </div>

          <button
            onClick={() => navigate("/assets")}
            style={backBtn}
          >
            Back to Assets
          </button>
        </div>

        {message && (
          <p
            style={{
              backgroundColor:
                message === "Asset updated successfully" ? "#dcfce7" : "#fee2e2",
              color:
                message === "Asset updated successfully" ? "#166534" : "#991b1b",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleUpdate}>
          <div style={gridStyle}>
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={inputStyle}
              >
                <option value="IT Asset">IT Asset</option>
                <option value="Office Equipment">Office Equipment</option>
                <option value="Software License">Software License</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Serial Number</label>
              <input
                type="text"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Purchase Date</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
              >
                <option value="Available">Available</option>
                <option value="Assigned">Assigned</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <button type="submit" style={updateBtn}>
            Update Asset
          </button>
        </form>
      </div>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "18px",
  marginBottom: "24px",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "600",
  color: "#374151",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  outline: "none",
  boxSizing: "border-box",
};

const updateBtn = {
  padding: "12px 18px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};

const backBtn = {
  padding: "10px 16px",
  backgroundColor: "#6b7280",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default EditAsset;