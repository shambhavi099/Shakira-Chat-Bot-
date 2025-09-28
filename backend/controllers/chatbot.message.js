import User from "../models/user.model.js";
import Bot from "../models/bot.model.js"; // 

export const Message = async (req, res) => {
  try {
    const { text } = req.body;
    console.log("User text:", text);

    if (!text) {
      return res.status(400).json({ message: "Text is required" });
    }

    // Save user message
    const user = await User.create({
      sender: "user",
      text,
    });

    // Predefined bot responses
    const botResponses = {
      "hello": "Hi there! How can I assist you today?",
      "how are you?": "I'm just a bot, but I'm here to help you!",
      "what is your name?": "I'm ChatBot, your virtual assistant.",
      "default": "I'm sorry, I don't understand that. Can you please rephrase?",
    };

    // Normalize text (case insensitive)
    const normalizedText = text.trim().toLowerCase();
    const botReply = botResponses[normalizedText] || "Soory, I don't understand that. Can you please rephrase?";

    // Save bot message
    const bot = await Bot.create({
      sender: "bot",
      text: botReply,
    });

    // Send response back
    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });

  } catch (error) {
    console.error("Error in Message controller:", error);
    return res.status(500).json({ error: "Internal Server Error" }); // ✅ fixed
  }
};
