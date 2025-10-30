import { supabaseAdmin } from "../config/supabase.js";

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.sb_access_token;
    if (!token) return res.redirect("/login");

    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data.user) {
      res.clearCookie("sb_access_token");
      return res.redirect("/login");
    }

    req.user = data.user;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.clearCookie("sb_access_token");
    res.redirect("/login");
  }
}
