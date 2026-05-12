import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
        role: "viewer",
      });

      setMessage("Account created successfully");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  const isSuccess = message === "Account created successfully";

  return (
    <div style={styles.page}>
      <div style={styles.bgShapeOne}></div>
      <div style={styles.bgShapeTwo}></div>

      <div style={styles.leftPanel}>
        <div style={styles.brandBadge}>AMS</div>
        <h1 style={styles.heroTitle}>Create Your Asset Portal Account</h1>
        <p style={styles.heroText}>
          Join the asset management workspace to view assigned assets, track
          availability, and interact with the chatbot assistant securely.
        </p>

        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>🧾 User Registration</div>
          <div style={styles.featureCard}>🔐 Secure Login</div>
          <div style={styles.featureCard}>📦 Asset Visibility</div>
          <div style={styles.featureCard}>🤖 Smart Assistant</div>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.cardTop}>
          <div style={styles.iconBox}>👤</div>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Register to access the asset system</p>
        </div>

        {message && (
          <p
            style={{
              ...styles.message,
              backgroundColor: isSuccess ? "#dcfce7" : "#fee2e2",
              color: isSuccess ? "#166534" : "#991b1b",
            }}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleRegister}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.primaryBtn}>
            Create Account
          </button>
        </form>

        <button onClick={() => navigate("/")} style={styles.secondaryBtn}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background:
      "radial-gradient(circle at top right, #06b6d4 0, transparent 30%), linear-gradient(135deg, #020617 0%, #0f172a 45%, #1e293b 100%)",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    alignItems: "center",
    gap: "40px",
    padding: "40px 8%",
    color: "#fff",
  },

  bgShapeOne: {
    position: "absolute",
    width: "420px",
    height: "420px",
    borderRadius: "50%",
    background: "rgba(37, 99, 235, 0.22)",
    filter: "blur(20px)",
    top: "-120px",
    left: "-100px",
  },

  bgShapeTwo: {
    position: "absolute",
    width: "320px",
    height: "320px",
    borderRadius: "50%",
    background: "rgba(6, 182, 212, 0.18)",
    filter: "blur(25px)",
    bottom: "-100px",
    right: "-80px",
  },

  leftPanel: {
    position: "relative",
    zIndex: 1,
  },

  brandBadge: {
    width: "72px",
    height: "72px",
    borderRadius: "22px",
    background: "linear-gradient(135deg, #2563eb, #06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    letterSpacing: "1px",
    boxShadow: "0 20px 50px rgba(37, 99, 235, 0.35)",
    marginBottom: "26px",
  },

  heroTitle: {
    fontSize: "52px",
    lineHeight: "1.05",
    margin: "0 0 20px",
    maxWidth: "680px",
  },

  heroText: {
    fontSize: "18px",
    color: "#cbd5e1",
    maxWidth: "620px",
    lineHeight: "1.7",
    marginBottom: "32px",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(180px, 1fr))",
    gap: "16px",
    maxWidth: "520px",
  },

  featureCard: {
    padding: "16px 18px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    backdropFilter: "blur(12px)",
    color: "#e2e8f0",
    fontWeight: "600",
  },

  card: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "440px",
    marginLeft: "auto",
    background: "rgba(255, 255, 255, 0.94)",
    color: "#0f172a",
    padding: "34px",
    borderRadius: "28px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
    border: "1px solid rgba(255,255,255,0.4)",
  },

  cardTop: {
    textAlign: "center",
    marginBottom: "24px",
  },

  iconBox: {
    width: "64px",
    height: "64px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #dbeafe, #cffafe)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 14px",
    fontSize: "28px",
  },

  title: {
    margin: 0,
    fontSize: "30px",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    margin: "8px 0 0",
  },

  message: {
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "18px",
    textAlign: "center",
    fontWeight: "600",
  },

  formGroup: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "700",
    color: "#334155",
    fontSize: "14px",
  },

  input: {
    width: "100%",
    padding: "14px 15px",
    border: "1px solid #cbd5e1",
    borderRadius: "14px",
    outline: "none",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
  },

  primaryBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #2563eb, #06b6d4)",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "800",
    fontSize: "15px",
    marginTop: "4px",
    marginBottom: "12px",
    boxShadow: "0 12px 25px rgba(37, 99, 235, 0.35)",
  },

  secondaryBtn: {
    width: "100%",
    padding: "13px",
    backgroundColor: "#e2e8f0",
    color: "#0f172a",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "800",
  },
};

export default Register;