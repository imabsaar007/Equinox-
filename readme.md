

## 🌓 **Equinox — AI-Powered Conversational Platform**

**Equinox** is a full-stack LLM application that integrates **Google Gemini 2.5 API** for intelligent content generation and **Supabase Auth** for secure user authentication.
Built with **Node.js**, **Express**, and **EJS**, Equinox delivers a clean, fast, and secure chat experience with a modern landing interface.

---

### 🚀 **Tech Stack**

| Layer                    | Technologies Used                       |
| ------------------------ | --------------------------------------- |
| **Frontend**             | EJS, Tailwind CSS, JavaScript           |
| **Backend**              | Node.js, Express.js                     |
| **AI Model**             | Google Gemini 2.5 (via `@google/genai`) |
| **Database & Auth**      | Supabase (PostgreSQL + Auth)            |
| **Templating & Routing** | Express with EJS views                  |
| **Session Handling**     | Supabase JWT + Secure Cookies           |

---

### 🌟 **Key Features**

* 🔐 **Supabase Authentication**

  * Secure sign-up, sign-in, and logout
  * Session stored in HTTP-only cookies
  * Protected chat route (`/chat`)

* 💬 **Gemini AI Integration**

  * Sends queries directly to Google Gemini 2.5 Flash
  * Returns rich, intelligent responses in real-time

* 🪶 **Modern UI**

  * Elegant dark-themed landing page with TailwindCSS
  * Separate login and signup pages for smooth UX
  * Responsive design for all devices

* 🧠 **Scalable Architecture**

  * Clean folder structure
  * Modular code (routes, middleware, config)
  * Easy to extend with new features

---

### 📁 **Folder Structure**

```
Equinox/
│
├── config/
│   └── supabase.js              # Supabase client setup
│
├── middlewares/
│   └── auth.js                  # Auth middleware (protects /chat)
│
├── routes/
│   └── auth.js                  # Handles Supabase session & logout
│
├── views/
│   ├── index.ejs                # Landing page
│   ├── signup.ejs               # Signup form
│   ├── login.ejs                # Login form
│   └── chat.ejs                 # Chat interface
│
├── public/js/auth.js            # Supabase Frontend
│
├── .env                         # Environment variables
├── index.js                     # Main Express server
├── package.json
└── README.md
```

---

### ⚙️ **Environment Variables**

Create a `.env` file in the project root and add the following:

```env
PORT=3000
NODE_ENV=development

GEMINI_API_KEY=your_gemini_api_key_here

SUPABASE_URL=https://yourprojectid.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

> 🧩 Get your Supabase keys from your Supabase project → Settings → API.
> Never expose your **Service Role Key** publicly.

---

### 🧩 **Installation & Setup**

1. **Clone the repository**

   ```bash
   git clone https://github.com/imabsaar007/Equinox.git
   cd Equinox
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create your `.env` file**
   Add all necessary API keys and environment variables.

4. **Run the server**

   ```bash
   node index.js
   ```

   Server will start at:
   👉 `http://localhost:3000`

---

### 💡 **Routes Overview**

| Route          | Type | Description                    |
| -------------- | ---- | ------------------------------ |
| `/`            | GET  | Landing Page                   |
| `/signup`      | GET  | Signup Page                    |
| `/login`       | GET  | Login Page                     |
| `/chat`        | GET  | Protected Chat (requires auth) |
| `/api/content` | POST | Sends user query to Gemini API |
| `/api/session` | POST | Sets Supabase session cookie   |
| `/logout`      | POST | Logs out user & clears cookie  |

---

### 🪄 **Usage Flow**

1. Visit the landing page → click **Get Started**
2. Create an account → `/signup`
3. Sign in via `/login`
4. Once authenticated, access `/chat` to interact with Equinox AI
5. Messages are sent to Gemini API → response is displayed instantly
6. Logout securely when done

---

### 🧱 **Future Enhancements**

* 🗂️ Chat history storage (using Supabase Database)
* 🧠 Model selector (switch between Gemini models)
* 💾 User profile customization
* 📱 Responsive PWA (Progressive Web App) support

---

### 🧑‍💻 **Developer**

**Md Absaar**
📍 Kolkata, India
📧 [imabsaar007@gmail.com](mailto:imabsaar007@gmail.com)
🔗 [LinkedIn](https://linkedin.com/in/md-absaar-096534244) | [GitHub](https://github.com/imabsaar007)

---

### 🪶 **License**

This project is licensed under the **MIT License** — you’re free to use, modify, and distribute it with attribution.

---

### 🌌 **Equinox — “The Balance Between Light & Intelligence”**

> *“Built for minds that question, designed for ideas that inspire.”*

---


