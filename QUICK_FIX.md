# 🚨 QUICK FIX: "Setting up your AI assistant..." Stuck Issue

## The Problem
Your app is stuck because the **backend server is not running** or **missing API keys**.

## ⚡ Quick Solution (3 Steps)

### Option 1: Automated Setup (Recommended)

Run this command in PowerShell from the project root:
```powershell
cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main"
.\setup.ps1
```

This will guide you through entering your API keys.

### Option 2: Manual Setup

#### Step 1: Create Backend .env File
```powershell
cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\nodejs-ai-assistant"
Copy-Item .env.template .env
notepad .env
```

Add your API keys:
```env
STREAM_API_KEY=your_key_here
STREAM_API_SECRET=your_secret_here
OPENAI_API_KEY=your_key_here
TAVILY_API_KEY=your_key_here
PORT=3000
```

#### Step 2: Create Frontend .env File
```powershell
cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\react-stream-ai-assistant"
Copy-Item .env.template .env
notepad .env
```

Add your Stream API key:
```env
VITE_STREAM_API_KEY=your_key_here
VITE_BACKEND_URL=http://localhost:3000
```

#### Step 3: Start Both Servers

**Terminal 1 (Backend):**
```powershell
cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\nodejs-ai-assistant"
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\react-stream-ai-assistant"
npm run dev
```

## 🔑 Where to Get API Keys

| Service | URL | Free Tier |
|---------|-----|-----------|
| **GetStream** | https://getstream.io/chat/trial/ | ✅ Yes |
| **OpenAI** | https://platform.openai.com/ | ❌ Paid (but cheap) |
| **Tavily** | https://tavily.com/ | ✅ Yes |

## ✅ How to Know It's Working

1. **Backend terminal** should show: `Server is running on http://localhost:3000`
2. **Frontend terminal** should show: `Local: http://localhost:8080/`
3. **Browser** should load the chat interface (not stuck on loading)

## 🐛 Still Not Working?

Check the browser console (F12 → Console tab) for errors. Common issues:

- **"Failed to fetch token"** → Backend not running or wrong URL
- **"Missing VITE_STREAM_API_KEY"** → Frontend .env file missing or incorrect
- **"Missing required environment variables"** → Backend .env file missing or incorrect

## 📞 Need More Help?

See `SETUP_INSTRUCTIONS.md` for detailed troubleshooting steps.
