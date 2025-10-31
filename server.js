// ======== 1. استيراد المكتبات ========
import express from "express";
import cors from "cors";
// ⚠️ استبدلنا OpenAI بمكتبة GoogleGenAI
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from 'url';

// مسار الدليل الحالي 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ======== 2. إعداد التطبيق والـ CORS ========
const app = express();
const PORT = 5000;

// لخدمة الملفات من نفس مجلد server.js
app.use(express.static(__dirname)); 

// إعداد CORS والسماح باستقبال بيانات JSON
app.use(cors());
app.use(express.json());

// ======== 3. إعداد عميل Gemini ========
// ⚠️ ضع مفتاح Gemini API الجديد هنا (يبدأ عادةً بـ AIza...)
const ai = new GoogleGenAI({
  apiKey: "AIzaSyBMEqfZL6LvBEzn3k93VGSZLNUksEjQLRM" 
});

// ======== 4. نقطة نهاية المحادثة (الـ API الخاص بك) ========
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    console.log("📩 رسالة المستخدم:", userMessage);

    // ⚠️ تم تعديل طريقة الاتصال لاستخدام Gemini
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // نموذج سريع ومناسب للتجربة المجانية
      contents: [{ role: "user", parts: [{ text: userMessage }] }],
    });

    // ⚠️ تم تعديل طريقة استخراج الرد
    const botReply = response.text || "لم أتلق ردًا صحيحًا من Gemini.";

    console.log("🤖 رد البوت:", botReply);
    res.json({ reply: botReply });
  } catch (error) {
    console.error("❌ خطأ Gemini:", error.message);
    // رسالة خطأ جديدة تشير إلى Gemini
    res.status(500).json({ error: "خطأ في الاتصال بـ Gemini. (تأكد من المفتاح أو الإعدادات)." });
  }
});

// ======== 5. تشغيل السيرفر ========
app.listen(PORT, () => {
    console.log(`🚀 السيرفر شغال على: http://localhost:${PORT}`);
    console.log(`🔗 افتح الموقع من: http://localhost:${PORT}/game.html`); 
});