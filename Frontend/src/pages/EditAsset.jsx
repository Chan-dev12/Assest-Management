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

  const isSuccess = message === "Asset updated successfully";

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <p style={styles.smallText}>UPDATE ASSET</p>

            <h1 style={styles.title}>Edit Asset</h1>

            <p style={styles.subtitle}>
              Modify the asset information, status, category, and location.
            </p>
          </div>

          <button
            onClick={() => navigate("/assets")}
            style={styles.backBtn}
          >
            ⬅ Back to Assets
          </button>
        </div>

        <div style={styles.formCard}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>✏️</div>

            <div>
              <h2 style={styles.cardTitle}>Asset Information</h2>

              <p style={styles.cardSubtitle}>
                Update the selected asset details below.
              </p>
            </div>
          </div>

          {message && (
            <div
              style={{
                ...styles.messageBox,
                background: isSuccess
                  ? "rgba(16,185,129,0.16)"
                  : "rgba(239,68,68,0.16)",

                color: isSuccess ? "#86efac" : "#fecaca",

                borderColor: isSuccess
                  ? "rgba(16,185,129,0.3)"
                  : "rgba(239,68,68,0.3)",
              }}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleUpdate}>
            <div style={styles.grid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Asset Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter asset name"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Category</label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={styles.input}
                >
                  <option value="IT Asset">IT Asset</option>

                  <option value="Office Equipment">
                    Office Equipment
                  </option>

                  <option value="Software License">
                    Software License
                  </option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Serial Number</label>

                <input
                  type="text"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  placeholder="Enter serial number"
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Purchase Date</label>

                <input
                  type="date"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={styles.input}
                >
                  <option value="Available">Available</option>

                  <option value="Assigned">Assigned</option>

                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Location</label>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.actions}>
              <button type="submit" style={styles.updateBtn}>
                ✅ Update Asset
              </button>

              <button
                type="button"
                onClick={() => navigate("/assets")}
                style={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const glass = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.12)",
  backdropFilter: "blur(18px)",
  borderRadius: "26px",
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

    maxWidth: "980px",

    margin: "0 auto",
  },

  header: {
    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    gap: "20px",

    flexWrap: "wrap",

    marginBottom: "28px",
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

    maxWidth: "620px",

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

  formCard: {
    ...glass,

    padding: "32px",

    boxShadow: "0 24px 70px rgba(0,0,0,0.28)",
  },

  cardHeader: {
    display: "flex",

    alignItems: "center",

    gap: "18px",

    marginBottom: "26px",
  },

  iconBox: {
    width: "70px",

    height: "70px",

    borderRadius: "22px",

    background: "linear-gradient(135deg,#2563eb,#06b6d4)",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontSize: "32px",

    boxShadow: "0 16px 35px rgba(37,99,235,0.35)",
  },

  cardTitle: {
    margin: 0,

    fontSize: "26px",
  },

  cardSubtitle: {
    margin: "8px 0 0",

    color: "#cbd5e1",
  },

  messageBox: {
    padding: "14px",

    borderRadius: "16px",

    border: "1px solid",

    marginBottom: "22px",

    fontWeight: "700",
  },

  grid: {
    display: "grid",

    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",

    gap: "20px",

    marginBottom: "28px",
  },

  formGroup: {
    display: "flex",

    flexDirection: "column",
  },

  label: {
    marginBottom: "8px",

    fontWeight: "800",

    color: "#e2e8f0",

    fontSize: "14px",
  },

  input: {
    width: "100%",

    padding: "14px",

    border: "1px solid rgba(255,255,255,0.12)",

    borderRadius: "14px",

    outline: "none",

    background: "rgba(255,255,255,0.1)",

    color: "#fff",

    fontSize: "15px",
  },

  actions: {
    display: "flex",

    gap: "14px",

    flexWrap: "wrap",
  },

  updateBtn: {
    padding: "14px 22px",

    background: "linear-gradient(135deg,#2563eb,#3b82f6)",

    color: "#fff",

    border: "none",

    borderRadius: "14px",

    cursor: "pointer",

    fontWeight: "800",

    boxShadow: "0 14px 30px rgba(37,99,235,0.28)",
  },

  cancelBtn: {
    padding: "14px 22px",

    background: "rgba(255,255,255,0.12)",

    color: "#fff",

    border: "none",

    borderRadius: "14px",

    cursor: "pointer",

    fontWeight: "800",
  },
};

export default EditAsset;