import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

// بيئة OpenAI API Key (تضيفه في Render Dashboard داخل Environment Variables)
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// الراوت اللي Whatauto يرسله له
app.post("/message", async (req, res) => {
  try {
    const userMessage = req.body.message || "مرحبا";

    // طلب إلى OpenAI
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // تقدر تغير لـ gpt-4 لو عندك صلاحية
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "عذرًا لم أتمكن من الرد الآن.";

    // Whatauto ينتظر رد JSON بهذا الشكل:
    res.json({ reply });

  } catch (err) {
    console.error("Error:", err);
    res.json({ reply: "حصل خطأ في الخادم 🚨" });
  }
});

// تشغيل السيرفر على Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
