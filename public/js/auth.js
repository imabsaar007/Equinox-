// public/js/auth.js
const SUPABASE_URL = "https://shtbkphpjvaazcwrenet.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNodGJrcGhwanZhYXpjd3JlbmV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4MDEyNzYsImV4cCI6MjA3NzM3NzI3Nn0.7wqqj6vGHBe_KN_O61tEhuZL2EE4FJomADPLz9jOynU";

const { createClient } = supabase;
const _supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function login(email, password) {
  const { data, error } = await _supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await setSession(data.session.access_token);
  window.location.href = "/chat";
}

async function signup(email, password, name) {
  const { data, error } = await _supabase.auth.signUp({
    email,
    password,
    options: { data: { name } }
  });
  if (error) throw error;
  if (data.user && !data.user.confirmed_at) {
    alert("Check your email for confirmation link!");
    window.location.href = "/login";
  }
}

async function setSession(token) {
  await fetch("/api/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken: token })
  });
}

async function logout() {
  await fetch("/logout", { method: "POST" });
  window.location.href = "/login";
}

// Export for use in EJS
window.Auth = { login, signup, logout };