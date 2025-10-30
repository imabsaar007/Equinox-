import express from "express";
import { supabaseAdmin } from "../config/supabase.js";

const router = express.Router();

// 🧩 Handle session token sent from frontend after login/signup
router.post("/api/session", async (req, res) => {
  try {
    const { accessToken } = req.body;
    if (!accessToken) return res.status(400).json({ error: "Access token missing" });

    const { data, error } = await supabaseAdmin.auth.getUser(accessToken);
    if (error || !data.user) return res.status(401).json({ error: "Invalid token" });

    res.cookie("sb_access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 🧩 Logout route
router.post("/logout", (req, res) => {
  res.clearCookie("sb_access_token");
  res.redirect("/login");
});

export default router;
