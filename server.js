import express from "express";

const app = express();

const PORT = process.env.PORT || 10000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    if (!OPENAI_API_KEY) {
      return res.status(500).json({ error: "No API key" });
    }

    const { message } = req.body;

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Ты AI Pro Max" },
          { role: "user", content: message }
        ]
      })
    });

    const data = await r.json();

    res.json({
      reply: data?.choices?.[0]?.message?.content || "Ошибка"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server crash" });
  }
});

app.listen(PORT, () => {
  console.log("🔥 Server running on port " + PORT);
});
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* --- FIX Cannot GET / --- */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
