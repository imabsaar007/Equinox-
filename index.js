// index.js
import dotenv from "dotenv";
import express from "express";
import { GoogleGenAI } from "@google/genai";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

// Local imports
import authRoutes from "./routes/auth.js";
import { requireAuth } from "./middlewares/auth.js";


dotenv.config();

// ---------  INITIAL SETUP  ----------
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("❌ FATAL: GEMINI_API_KEY missing in environment variables.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const app = express();
const PORT = process.env.PORT || 3000;

// For ES modules path resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------  MIDDLEWARES  ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// ---------  ROUTES IMPORT  ----------
app.use(authRoutes);

// ---------  GEMINI FUNCTION  ----------
async function generateContent(question) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: question }] }],
  });
  return response.text;
}

// ---------  PAGES (EJS)  ----------
app.get("/", (req, res) => {
  res.render("index", { message: "Hello, Equinox is running!" });
});

app.get("/login", (req, res) => res.render("login"));
app.get("/signup", (req, res) => res.render("signup"));
app.get("/chat", requireAuth, (req, res) => res.render("chat", { user: req.user }));

// ---------  GEMINI API ROUTE  ----------
app.all("/api/content", async (req, res) => {
  try {
    const question =
      req.method === "GET" ? req.query.question : req.body.question;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        error:
          "Please provide a valid 'question' string (via query or JSON body).",
      });
    }

    const result = await generateContent(question);
    res.json({ content: result });
  } catch (err) {
    console.error("❌ Error generating content:", err.message);
    res
      .status(500)
      .json({ error: "Failed to generate content.", details: err.message });
  }
});

// ---------  FALLBACK / 404  ----------
app.use((req, res) => {
  res.status(404).send("404 - Page Not Found");
});

// ---------  SERVER START  ----------
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
