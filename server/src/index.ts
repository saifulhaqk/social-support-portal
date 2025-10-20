import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();
const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
app.use(cors());
app.use(express.json());

app.get("/api/health", (_, res) => res.json({ ok: true }));

// AI Suggestion proxy
app.post("/api/ai-suggest", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt: string };

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You help citizens clearly describe their financial and employment situation for social support applications. Keep the tone respectful, concise, and first-person.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      }
    );

    const suggestion = response.data?.choices?.[0]?.message?.content || "";
    res.json({ suggestion });
  } catch (err: any) {
    console.error("AI error:", err?.response?.data || err.message);
    res.status(500).json({
      error: "Failed to get AI suggestion. Please try again later.",
      details: err?.response?.data || err.message,
    });
  }
});

// Mock submit endpoint
app.post("/api/submit", async (req, res) => {
  // Simulate processing delay and echo back
  await new Promise((resolve) => setTimeout(resolve, 800));
  res.json({
    ok: true,
    receivedAt: new Date().toISOString(),
    payload: req.body,
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
