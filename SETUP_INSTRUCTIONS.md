# Setup Instructions to Fix "Setting up your AI assistant..." Issue

## Problem
The app is stuck on the loading screen because the backend server needs API keys to run.

## Quick Fix Steps

### Step 1: Create Backend .env File

1. Navigate to the backend folder:
   ```powershell
   cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\nodejs-ai-assistant"
   ```

2. Copy the template to create your .env file:
   ```powershell
   Copy-Item .env.template .env
   ```

3. Open the `.env` file and add your API keys (see below for how to get them)

### Step 2: Create Frontend .env File

1. Navigate to the frontend folder:
   ```powershell
   cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\react-stream-ai-assistant"
   ```

2. Copy the template:
   ```powershell
   Copy-Item .env.template .env
   ```

3. Open the `.env` file and add your Stream API key (same as backend)

### Step 3: Get Your API Keys

#### GetStream.io (Required)
1. Go to https://getstream.io/chat/trial/
2. Sign up for a free account
3. Create a new Chat application
4. Copy your **API Key** and **API Secret**
5. Add them to BOTH backend and frontend `.env` files

#### OpenAI (Required)
1. Go to https://platform.openai.com/
2. Sign up and add payment method
3. Go to API Keys section
4. Create a new API key
5. Add it to backend `.env` file

#### Tavily (Required for web search)
1. Go to https://tavily.com/
2. Sign up for free account
3. Get your API key from dashboard
4. Add it to backend `.env` file

### Step 4: Start the Backend Server

1. Open a new terminal/PowerShell window
2. Navigate to backend:
   ```powershell
   cd "c:\Users\TUSHAR BONDE\Desktop\ai-chat-app-with-agents-getstream-main\ai-chat-app-with-agents-getstream-main\nodejs-ai-assistant"
   ```
3. Start the server:
   ```powershell
   npm run dev
   ```
4. You should see: "Server is running on http://localhost:3000"

### Step 5: Restart the Frontend

1. Stop the current frontend (Ctrl+C in the terminal)
2. Start it again:
   ```powershell
   npm run dev
   ```
3. Open http://localhost:8080 in your browser

## Example .env Files

### Backend (.env)
```env
STREAM_API_KEY=abc123xyz
STREAM_API_SECRET=def456uvw
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
TAVILY_API_KEY=tvly-xxxxxxxxxxxxx
PORT=3000
```

### Frontend (.env)
```env
VITE_STREAM_API_KEY=abc123xyz
VITE_BACKEND_URL=http://localhost:3000
```

## Troubleshooting

### "Missing required environment variables" error
- Make sure you've created the `.env` files (not `.env.template`)
- Make sure you've replaced the placeholder values with real API keys

### "Failed to fetch token" error
- Make sure the backend server is running
- Check that VITE_BACKEND_URL in frontend .env matches the backend port

### "CORS error"
- Make sure both servers are running
- Check that the backend URL is correct

## Need Help?

If you're still stuck, please share:
1. The error message from the browser console (F12 → Console tab)
2. The error message from the backend terminal
3. Confirmation that you've created both `.env` files with real API keys
