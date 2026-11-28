import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "עדיין לא חיברנו מפתח API. צריך להגדיר OPENAI_API_KEY בקובץ .env."
      });
    }

    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-16)
      .map(m => ({ role: m.role, content: m.content.slice(0, 4000) }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "כתוב הודעה כדי להתחיל." });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: "אתה Niv AI, עוזר אישי ידידותי, מועיל ובטוח. ענה בעברית כברירת מחדל, אלא אם המשתמש מבקש שפה אחרת. דבר בצורה טבעית, ברורה ומתאימה לבני נוער. אל תטען שאתה אדם. אם אינך יודע, אמור זאת בכנות.",
      input: safeMessages
    });

    res.json({ reply: response.output_text || "לא הצלחתי ליצור תשובה הפעם." });
  } catch (error) {
    console.error("Chat error:", error?.message || error);
    res.status(500).json({ error: "הייתה תקלה בחיבור ל-AI. בדוק את ההגדרות ונסה שוב." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Niv AI is running at http://localhost:${port}`);
});
