const { ChatGroq } = require("@langchain/groq");
const stringSimilarity = require("string-similarity");

const Asset = require("../models/asset");
const User = require("../models/User");

const llm = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0.3,
  maxRetries: 2,
});

const askLLM = async (userMessage, userRole, chatHistory = []) => {
  const messages = [
    {
      role: "system",
      content: `
You are an asset management assistant.

User role: ${userRole}

Rules:
- Keep answers short and clear.
- Do not invent asset counts.
- If role is not admin, deny admin-only data.
      `,
    },
    ...chatHistory,
    {
      role: "user",
      content: userMessage,
    },
  ];

  const response = await llm.invoke(messages);

  return response.content || "I could not generate a response.";
};

// FUZZY MATCH FUNCTION
const isSimilar = (message, keywords) => {
  const words = message.split(" ");

  for (const word of words) {
    const match = stringSimilarity.findBestMatch(word, keywords);

    if (match.bestMatch.rating > 0.7) {
      return true;
    }
  }

  return false;
};

const chatbotReply = async (req, res) => {
  try {
    const message = (req.body.message || "").toLowerCase().trim();

    const originalMessage = req.body.message || "";

    const chatHistory = req.body.history || [];

    const userRole = req.user?.role || "user";

    const userId = req.user?._id || req.user?.id;

    // AVAILABLE
    if (
      isSimilar(message, [
        "available",
        "free",
        "unassigned",
      ])
    ) {
      const count = await Asset.countDocuments({
        status: { $regex: /^available$/i },
      });

      return res.json({
        reply: `Available assets: ${count}`,
      });
    }

    // ASSIGNED
    if (
      isSimilar(message, [
        "assigned",
        "allocated",
      ])
    ) {
      const count = await Asset.countDocuments({
        status: { $regex: /^assigned$/i },
      });

      return res.json({
        reply: `Assigned assets: ${count}`,
      });
    }

    // MY ASSETS
    if (
      message.includes("my") &&
      isSimilar(message, ["asset", "assets"])
    ) {
      const assets = await Asset.find({
        assignedTo: userId,
      });

      if (!assets.length) {
        return res.json({
          reply: "No assets assigned to you.",
        });
      }

      const names = assets.map((a) => a.name).join(", ");

      return res.json({
        reply: `Your assets: ${names}`,
      });
    }

    // ADMIN ONLY
    if (
      isSimilar(message, [
        "total",
        "maintenance",
        "repair",
        "users",
      ])
    ) {
      if (userRole !== "admin") {
        return res.json({
          reply:
            "You are not authorized to access that information.",
        });
      }

      // TOTAL USERS
      if (
        isSimilar(message, ["users"])
      ) {
        const totalUsers = await User.countDocuments();

        return res.json({
          reply: `Total users: ${totalUsers}`,
        });
      }

      // MAINTENANCE
      if (
        isSimilar(message, [
          "maintenance",
          "repair",
        ])
      ) {
        const count = await Asset.countDocuments({
          status: { $regex: /^maintenance$/i },
        });

        return res.json({
          reply: `Maintenance assets: ${count}`,
        });
      }

      // TOTAL ASSETS
      if (
        isSimilar(message, ["total"])
      ) {
        const total = await Asset.countDocuments();

        return res.json({
          reply: `Total assets: ${total}`,
        });
      }
    }

    // HELP
    if (
      isSimilar(message, [
        "asset",
        "assets",
        "help",
      ])
    ) {
      return res.json({
        reply:
          "Try asking: available assets, assigned assets, my assets, total assets, maintenance assets, or total users.",
      });
    }

    // LLM FALLBACK
    try {
      const llmReply = await askLLM(
        originalMessage,
        userRole,
        chatHistory
      );

      return res.json({
        reply: llmReply,
      });
    } catch (llmError) {
      console.error("LLM error:", llmError.message);

      return res.json({
        reply:
          "I couldn't understand that completely. Try asking about assets, users, available assets, assigned assets, or maintenance.",
      });
    }
  } catch (error) {
    console.error("Chatbot controller error:", error);

    return res.status(500).json({
      reply: "Server error",
    });
  }
};

module.exports = {
  chatbotReply,
};