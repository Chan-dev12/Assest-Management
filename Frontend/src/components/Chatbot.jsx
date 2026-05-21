import React, { useState, useRef, useEffect } from "react";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const userId = user?._id || user?.id || "guest";
  const userRole = user?.role || "user";

  const getWelcomeMessage = () => {
    if (userRole === "admin") {
      return "Hi Admin! Ask about total assets, available assets, assigned assets, maintenance assets, total users, or my assets.";
    }

    return "Hi! Ask about available assets, assigned assets, or my assets.";
  };

  const getStorageKey = () => `chat_history_${userId}`;

  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem(getStorageKey());

    return savedMessages
      ? JSON.parse(savedMessages)
      : [{ sender: "bot", text: getWelcomeMessage() }];
  });

  const chatEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(getStorageKey(), JSON.stringify(messages));
  }, [messages, userId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const savedMessages = localStorage.getItem(getStorageKey());

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      setMessages([{ sender: "bot", text: getWelcomeMessage() }]);
    }
  }, [userId, userRole]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    const history = messages.slice(-6).map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text,
    }));

    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chatbot`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: userMessage,
          history: history,
        }),
      });

      const data = await response.json();

      const botText =
        data.reply ||
        data.message ||
        data.error ||
        "No response text received.";

      setMessages((prev) => [...prev, { sender: "bot", text: botText }]);
    } catch (error) {
      console.error("Chatbot fetch error:", error);

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Unable to connect to server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    const freshMessages = [{ sender: "bot", text: getWelcomeMessage() }];
    setMessages(freshMessages);
    localStorage.setItem(getStorageKey(), JSON.stringify(freshMessages));
  };

  return (
    <>
      <div
        style={styles.floatingButton}
        onClick={() => setIsOpen(!isOpen)}
        title="Open chatbot"
      >
        <span style={styles.floatIcon}>🤖</span>
        <span style={styles.pulse}></span>
      </div>

      {isOpen && (
        <div style={styles.chatContainer}>
          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <div style={styles.botAvatar}>AI</div>
              <div>
                <div style={styles.headerTitle}>Asset Assistant</div>
                <div style={styles.headerSub}>
                  {userRole === "admin" ? "Admin mode" : "User mode"} • Online
                </div>
              </div>
            </div>

            <div style={styles.headerActions}>
              <button onClick={clearChat} style={styles.clearBtn}>
                Clear
              </button>

              <button
                style={styles.closeBtn}
                onClick={() => setIsOpen(false)}
                title="Close"
              >
                ✕
              </button>
            </div>
          </div>

          <div style={styles.quickBar}>
            <button onClick={() => setInput("available assets")} style={styles.quickBtn}>
              Available
            </button>
            <button onClick={() => setInput("assigned assets")} style={styles.quickBtn}>
              Assigned
            </button>
            <button onClick={() => setInput("my assets")} style={styles.quickBtn}>
              My Assets
            </button>
          </div>

          <div style={styles.chatBox}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  ...styles.messageWrapper,
                  justifyContent:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                }}
              >
                {msg.sender === "bot" && <div style={styles.smallAvatar}>🤖</div>}

                <div
                  style={{
                    ...styles.message,
                    ...(msg.sender === "user"
                      ? styles.userMessage
                      : styles.botMessage),
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={styles.messageWrapper}>
                <div style={styles.smallAvatar}>🤖</div>
                <div style={{ ...styles.message, ...styles.botMessage }}>
                  <span style={styles.typingDot}>●</span>{" "}
                  <span style={styles.typingDot}>●</span>{" "}
                  <span style={styles.typingDot}>●</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div style={styles.inputArea}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about assets..."
              style={styles.input}
            />

            <button
              onClick={sendMessage}
              style={{
                ...styles.sendBtn,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
              disabled={loading}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  floatingButton: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "66px",
    height: "66px",
    borderRadius: "22px",
    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
    color: "#fff",
    fontSize: "26px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    zIndex: 2000,
    boxShadow: "0 18px 45px rgba(37,99,235,0.45)",
    border: "1px solid rgba(255,255,255,0.25)",
    position: "fixed",
  },

  floatIcon: {
    position: "relative",
    zIndex: 2,
  },

  pulse: {
    position: "absolute",
    width: "66px",
    height: "66px",
    borderRadius: "22px",
    background: "rgba(6,182,212,0.35)",
    filter: "blur(10px)",
    zIndex: 1,
  },

  chatContainer: {
    position: "fixed",
    bottom: "100px",
    right: "24px",
    width: "390px",
    height: "560px",
    background:
      "linear-gradient(180deg, rgba(15,23,42,0.96), rgba(2,6,23,0.96))",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "26px",
    display: "flex",
    flexDirection: "column",
    zIndex: 2000,
    boxShadow: "0 28px 80px rgba(0,0,0,0.42)",
    overflow: "hidden",
    backdropFilter: "blur(18px)",
  },

  header: {
    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
    color: "#fff",
    padding: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  botAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "900",
    border: "1px solid rgba(255,255,255,0.24)",
  },

  headerTitle: {
    fontWeight: "900",
    fontSize: "17px",
  },

  headerSub: {
    fontSize: "12px",
    opacity: 0.9,
    marginTop: "2px",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  clearBtn: {
    background: "rgba(255,255,255,0.18)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "10px",
    padding: "7px 10px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "800",
  },

  closeBtn: {
    width: "30px",
    height: "30px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.14)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "900",
  },

  quickBar: {
    display: "flex",
    gap: "8px",
    padding: "12px",
    background: "rgba(255,255,255,0.04)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },

  quickBtn: {
    flex: 1,
    padding: "8px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    color: "#dbeafe",
    fontSize: "12px",
    fontWeight: "800",
    cursor: "pointer",
  },

  chatBox: {
    flex: 1,
    padding: "14px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    background:
      "radial-gradient(circle at top left, rgba(37,99,235,0.16), transparent 30%)",
  },

  messageWrapper: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
    marginBottom: "12px",
  },

  smallAvatar: {
    width: "28px",
    height: "28px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    flexShrink: 0,
  },

  message: {
    padding: "11px 13px",
    borderRadius: "16px",
    maxWidth: "78%",
    wordBreak: "break-word",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  userMessage: {
    background: "linear-gradient(135deg,#2563eb,#3b82f6)",
    color: "#ffffff",
    borderBottomRightRadius: "6px",
    boxShadow: "0 8px 20px rgba(37,99,235,0.22)",
  },

  botMessage: {
    background: "rgba(255,255,255,0.1)",
    color: "#e2e8f0",
    border: "1px solid rgba(255,255,255,0.08)",
    borderBottomLeftRadius: "6px",
  },

  typingDot: {
    color: "#93c5fd",
    fontSize: "10px",
  },

  inputArea: {
    display: "flex",
    padding: "12px",
    gap: "10px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(15,23,42,0.96)",
  },

  input: {
    flex: 1,
    padding: "13px 14px",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "16px",
    outline: "none",
    fontSize: "14px",
    color: "#fff",
    background: "rgba(255,255,255,0.08)",
  },

  sendBtn: {
    width: "48px",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
    color: "#fff",
    fontWeight: "900",
    fontSize: "18px",
  },
};

export default Chatbot;