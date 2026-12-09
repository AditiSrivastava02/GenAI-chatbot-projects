# 🚀 Quick Start Guide - Grok Chatbot

## 5-Minute Setup

### Step 1: Get Your Grok API Key
1. Go to https://console.x.ai/
2. Sign in or create an account
3. Navigate to API Keys section
4. Click "Create API Key"
5. Copy your API key (it starts with `xai_`)

### Step 2: Set Up Files
1. Download these files to a folder:
   - `index.html`
   - `styles.css`
   - `script.js`

2. Open the folder in your terminal/command prompt

### Step 3: Run the Chatbot
- **Option A (Simplest)**: Double-click `index.html` to open in browser
- **Option B (Better)**: Run a local server:
  
  **Using Python 3:**
  ```bash
  python -m http.server 8000
  # Then open http://localhost:8000
  ```
  
  **Using Python 2:**
  ```bash
  python -m SimpleHTTPServer 8000
  ```
  
  **Using Node.js:**
  ```bash
  npx http-server
  # Then open http://localhost:8080
  ```
  
  **Using PHP:**
  ```bash
  php -S localhost:8000
  ```

### Step 4: Use the Chatbot
1. Browser will load the chatbot
2. When prompted, paste your Grok API key
3. Start typing messages
4. Press Ctrl+Enter (Cmd+Enter on Mac) or click Send

---

## 🔐 Production Setup (Recommended)

For a secure production deployment, follow these steps:

### Backend Setup (Node.js)

1. **Install dependencies**:
   ```bash
   npm install express cors dotenv
   ```

2. **Create `.env` file**:
   ```
   GROK_API_KEY=your_key_here
   PORT=5000
   ```

3. **Create `server.js`**:
   ```javascript
   const express = require('express');
   const cors = require('cors');
   require('dotenv').config();

   const app = express();
   app.use(cors());
   app.use(express.static('.')); // Serve static files
   app.use(express.json());

   app.post('/api/chat', async (req, res) => {
       try {
           const { messages } = req.body;
           const response = await fetch('https://api.x.ai/v1/chat/completions', {
               method: 'POST',
               headers: {
                   'Content-Type': 'application/json',
                   'Authorization': `Bearer ${process.env.GROK_API_KEY}`
               },
               body: JSON.stringify({
                   model: 'grok-2',
                   messages: messages,
                   temperature: 0.7,
                   max_tokens: 1024
               })
           });
           
           const data = await response.json();
           res.json(data);
       } catch (error) {
           res.status(500).json({ error: error.message });
       }
   });

   app.listen(process.env.PORT, () => {
       console.log(`Server running on port ${process.env.PORT}`);
   });
   ```

4. **Start server**:
   ```bash
   node server.js
   ```

5. **Update `script.js`** - Replace the API call in `sendToGrokAPI()`:
   ```javascript
   async function sendToGrokAPI(userMessage) {
       // ... existing code ...
       
       const response = await fetch('/api/chat', {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json'
           },
           body: JSON.stringify({ messages: messages })
       });
       
       // ... rest of code ...
   }
   ```

---

## 📋 Checklist

### Before going live:
- [ ] API key stored in backend environment variables only
- [ ] HTTPS enabled in production
- [ ] CORS configured for your domain only
- [ ] Rate limiting implemented
- [ ] Error handling in place
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices
- [ ] Monitored API usage
- [ ] Backup API key ready

---

## ⚡ Common Issues & Fixes

### Issue: "API key is required"
**Fix**: Reload the page and enter your API key when prompted

### Issue: "401 Unauthorized"
**Fix**: Your API key is invalid. Get a new one from console.x.ai

### Issue: Blank page
**Fix**: 
- Open browser console (F12)
- Check for error messages
- Make sure all files are in same folder

### Issue: Slow responses
**Fix**: 
- Check internet connection
- Try simpler prompts first
- Check Grok API status

### Issue: Messages not saving
**Fix**: 
- Enable localStorage in browser
- Clear browser cache
- Check browser storage limit

---

## 🎮 Testing the Chatbot

### Sample Prompts to Try:
1. "Hello, how are you?"
2. "Explain quantum computing"
3. "Write a haiku about AI"
4. "What is 2+2?"
5. "Tell me a joke"

### Performance Test:
- Send a message every 5 seconds
- Wait for responses
- Check if all messages appear
- Verify conversation history saves

---

## 📊 Monitor API Usage

1. Go to https://console.x.ai/
2. Check API usage dashboard
3. View:
   - Tokens used
   - API calls made
   - Response times
   - Error rates

---

## 🔒 Security Checklist

- [ ] API key never in frontend code
- [ ] API key never in git commits
- [ ] `.env` file in `.gitignore`
- [ ] HTTPS for all endpoints
- [ ] Input validation on backend
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Regular key rotation
- [ ] No hardcoded passwords

---

## 📞 Support

**Grok API Issues**: https://console.x.ai/
**JavaScript Help**: https://developer.mozilla.org/
**General Questions**: Check README.md for detailed docs

---

## ✨ Next Steps

1. ✅ Get chatbot running
2. 🎨 Customize colors and fonts
3. 🔧 Set up backend for security
4. 📱 Test on mobile
5. 🚀 Deploy to production
6. 📊 Monitor usage
7. 🔄 Iterate and improve

---

Happy chatting! 🤖
