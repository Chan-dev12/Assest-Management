const { ChatGroq } = require("@langchain/groq");
const stringSimilarity = require("string-similarity");

const Asset = require("../models/asset");
const User = require("../models/User");

const llm = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0.3,
  maxRetries: 2,
});

const intents = {
  available: [
    "available",
    "available assets",
    "free assets",
    "free",
    "unassigned assets",
  ],

  assigned: [
    "assigned",
    "assigned assets",
    "allocated",
    "allocated assets",
  ],

  maintenance: [
    "maintenance",
    "maintenance assets",
    "repair",
    "repair assets",
  ],

  total: [
    "total",
    "total assets",
    "all assets",
    "asset count",
    "how many assets",
  ],

  users: [
    "users",
    "total users",
    "user count",
    "how many users",
  ],

  myassets: [
    "my assets",
    "my asset",
    "assigned to me",
    "my assigned assets",
  ],

  help: ["help", "asset", "assets", "commands"],
};

function detectIntent(message) {
  let bestIntent = null;
  let bestScore = 0;

  for (const intent in intents) {
    const match = stringSimilarity.findBestMatch(message, intents[intent]);

    if (match.bestMatch.rating > bestScore) {
      bestScore = match.bestMatch.rating;
      bestIntent = intent;
    }
  }

  if (bestScore >= 0.35) {
    return bestIntent;
  }

  return null;
}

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
- If the user asks about actual asset counts, tell them to ask using commands like available assets, assigned assets, my assets, total assets, maintenance assets, or total users.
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

const chatbotReply = async (req, res) => {
  try {
    const message = (req.body.message || "").toLowerCase().trim();
    const originalMessage = req.body.message || "";
    const chatHistory = req.body.history || [];

    if (!message) {
      return res.status(400).json({
        reply: "Please enter a message so I can help you with asset details.",
      });
    }

    const userRole = req.user?.role || "user";
    const userId = req.user?._id || req.user?.id;

    const intent = detectIntent(message);

    if (intent === "available") {
      const count = await Asset.countDocuments({
        status: { $regex: /^available$/i },
      });

      return res.json({
        reply: `There are currently ${count} assets available in the system. These assets are not assigned to any user and can be allocated when needed.`,
      });
    }

    if (intent === "assigned") {
      const count = await Asset.countDocuments({
        status: { $regex: /^assigned$/i },
      });

      return res.json({
        reply: `There are currently ${count} assets assigned to users. These assets are already allocated and are not available for new assignment.`,
      });
    }

    if (intent === "myassets") {
      const assets = await Asset.find({
        assignedTo: userId,
      });

      if (!assets || assets.length === 0) {
        return res.json({
          reply:
            "You currently do not have any assets assigned to you in the system.",
        });
      }

      const names = assets.map((asset) => asset.name).join(", ");

      return res.json({
        reply: `The assets currently assigned to you are: ${names}.`,
      });
    }

    if (intent === "help") {
      return res.json({
        reply:
          "You can ask me questions like: available assets, assigned assets, my assets, total assets, maintenance assets, or total users.",
      });
    }

    if (
      intent === "total" ||
      intent === "maintenance" ||
      intent === "users"
    ) {
      if (userRole !== "admin") {
        return res.json({
          reply:
            "You are not authorized to access this information. Only admin users can view total assets, maintenance assets, and total users.",
        });
      }

      if (intent === "total") {
        const total = await Asset.countDocuments();

        return res.json({
          reply: `There are ${total} assets in total in the asset management system, including available, assigned, and maintenance assets.`,
        });
      }

      if (intent === "maintenance") {
        const count = await Asset.countDocuments({
          status: { $regex: /^maintenance$/i },
        });

        return res.json({
          reply: `There are currently ${count} assets under maintenance. These assets may need repair, inspection, or service before reuse.`,
        });
      }

      if (intent === "users") {
        const count = await User.countDocuments();

        return res.json({
          reply: `There are currently ${count} registered users in the system.`,
        });
      }
    }

    try {
      const llmReply = await askLLM(originalMessage, userRole, chatHistory);

      return res.json({
        reply: llmReply,
      });
    } catch (llmError) {
      console.error("LLM error:", llmError.message);

      return res.json({
        reply:
          "I couldn't understand that completely. Try asking about available assets, assigned assets, my assets, total assets, maintenance assets, or total users.",
      });
    }
  } catch (error) {
    console.error("Chatbot controller error:", error);

    return res.status(500).json({
      reply:
        "Something went wrong while processing your request. Please try again.",
    });
  }
};

module.exports = {
  chatbotReply,
};