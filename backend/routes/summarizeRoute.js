const express = require("express");
const axios = require("axios");
const router = express.Router();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

router.post("/", async (req, res) => {
  const { transcript, prompt } = req.body;

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "meta-llama/llama-4-scout-17b-16e-instruct",
        messages: [
          {
            role: "user",
            content: `Here is the meeting transcript: ${transcript}\n\nNow summarize it with focus: ${prompt}`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const summary = response.data.choices[0].message.content;
    res.json({ summary });
  } catch (error) {
    console.error("Summarization error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || "Something went wrong" });
  }
});

module.exports = router;
