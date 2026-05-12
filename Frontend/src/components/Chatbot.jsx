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
      const response = await fetch("http://localhost:5000/api/chatbot", {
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
        💬
      </div>

      {isOpen && (
        <div style={styles.chatContainer}>
          <div style={styles.header}>
            <span>Asset Chatbot</span>

            <div style={styles.headerActions}>
              <button onClick={clearChat} style={styles.clearBtn}>
                Clear
              </button>

              <span style={styles.closeBtn} onClick={() => setIsOpen(false)}>
                ✖
              </span>
            </div>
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
                <div
                  style={{
                    ...styles.message,
                    backgroundColor:
                      msg.sender === "user" ? "#2563eb" : "#e5e7eb",
                    color: msg.sender === "user" ? "#ffffff" : "#111827",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={styles.messageWrapper}>
                <div
                  style={{
                    ...styles.message,
                    backgroundColor: "#e5e7eb",
                    color: "#111827",
                  }}
                >
                  Typing...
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
              placeholder="Type message..."
              style={styles.input}
            />

            <button
              onClick={sendMessage}
              style={styles.sendBtn}
              disabled={loading}
            >
              Send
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
    bottom: "20px",
    right: "20px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    zIndex: 1000,
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },

  chatContainer: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "360px",
    height: "500px",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    zIndex: 1000,
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    overflow: "hidden",
  },

  header: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "12px 14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "600",
    fontSize: "18px",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  clearBtn: {
    background: "#ffffff",
    color: "#007bff",
    border: "none",
    borderRadius: "6px",
    padding: "4px 8px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
  },

  closeBtn: {
    cursor: "pointer",
    fontSize: "20px",
    lineHeight: 1,
  },

  chatBox: {
    flex: 1,
    padding: "12px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f9fafb",
  },

  messageWrapper: {
    display: "flex",
    marginBottom: "10px",
  },

  message: {
    padding: "10px 12px",
    borderRadius: "10px",
    maxWidth: "80%",
    wordBreak: "break-word",
    fontSize: "15px",
  },

  inputArea: {
    display: "flex",
    borderTop: "1px solid #ccc",
    backgroundColor: "#fff",
  },

  input: {
    flex: 1,
    padding: "12px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    color: "#111827",
  },

  sendBtn: {
    padding: "12px 16px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500",
  },
};

export default Chatbot;