# Grok Llama 3.1 B Chatbot

A modern, fully-functional chatbot built with **pure HTML, CSS, and JavaScript** using the Grok API with Llama 3.1 B model.

## 🎨 Features

- **Modern UI Design** - Dark theme with gradient accents and smooth animations
- **Real-time Chat** - Instant responses from Grok API
- **Conversation History** - Messages are saved in localStorage
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Error Handling** - Graceful error messages and status indicators
- **Auto-scrolling** - Messages scroll into view automatically
- **Character Counter** - Real-time character limit tracking
- **Sample Prompts** - Quick-start suggestions for new users
- **Loading Indicators** - Visual feedback during API calls
- **Keyboard Shortcuts** - Ctrl+Enter (Cmd+Enter on Mac) to send

## 📁 File Structure

```
.
├── index.html          # HTML markup and structure
├── styles.css          # Complete styling and animations
├── script.js           # Core chatbot logic and API integration
├── backend-example.js  # Optional: Secure backend reference
└── README.md          # This file
```

## 🚀 Quick Start

### 1. Basic Setup (Development)

1. **Download all files** to a folder
2. **Get a Grok API key**:
   - Go to https://console.x.ai/
   - Create an account or sign in
   - Generate API key from the console
3. **Open `index.html`** in your web browser
4. **Paste your API key** when prompted
5. **Start chatting!**

### 2. Production Setup (Recommended)

For production, use the backend proxy approach for better security:

#### Option A: Using Node.js/Express

1. **Install backend dependencies**:
   ```bash
   npm install express cors dotenv
   ```

2. **Create `.env` file** with your Grok API key:
   ```
   GROK_API_KEY=your_api_key_here
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

3. **Run the backend**:
   ```bash
   node backend-example.js
   ```

4. **Modify `script.js`** - Replace the direct API call in `sendToGrokAPI()` function:
   ```javascript
   // Replace this:
   const response = await fetch('https://api.x.ai/v1/chat/completions', {
       headers: {
           'Authorization': `Bearer ${apiKey}`
       },
       // ...
   });
   
   // With this:
   const response = await fetch('/api/chat', {
       method: 'POST',
       headers: {
           'Content-Type': 'application/json'
       },
       body: JSON.stringify({ messages: messages })
   });
   ```

5. **Update API key fetching** in `script.js`:
   ```javascript
   async function fetchApiKey() {
       try {
           const response = await fetch('/api/grok-api-key');
           const data = await response.json();
           apiKey = data.apiKey;
           updateStatus('Ready', 'default');
       } catch (error) {
           showError('Failed to fetch API key');
       }
   }
   ```

#### Option B: Using PHP Backend

Create a `get-api-key.php` file:
```php
<?php
// Enable CORS
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Your API key from environment variable
$apiKey = getenv('GROK_API_KEY');

if (empty($apiKey)) {
    http_response_code(500);
    echo json_encode(['error' => 'API key not configured']);
    exit;
}

echo json_encode(['apiKey' => $apiKey]);
?>
```

#### Option C: Using Python Flask

Create a `app.py`:
```python
from flask import Flask, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

@app.route('/api/grok-api-key')
def get_api_key():
    api_key = os.getenv('GROK_API_KEY')
    if not api_key:
        return jsonify({'error': 'API key not configured'}), 500
    return jsonify({'apiKey': api_key})

if __name__ == '__main__':
    app.run(debug=False, port=5000)
```

## 🔑 API Key Security

### ❌ Never do this:
- Hardcode API key in JavaScript files
- Store API key in localStorage for production
- Commit API keys to version control
- Display API key in browser console

### ✅ Always do this:
- Store API key in environment variables on backend
- Fetch API key from secure backend endpoint
- Use HTTPS in production
- Implement rate limiting and user authentication
- Rotate keys regularly
- Use different keys for development and production

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` (Windows/Linux) | Send message |
| `Cmd + Enter` (Mac) | Send message |
| `Tab` | Focus input field |

## ⚙️ Configuration

Edit the `CONFIG` object in `script.js` to customize:

```javascript
const CONFIG = {
    MAX_CHARS: 2000,              // Maximum message length
    AUTO_SCROLL_DELAY: 100,       // Scroll delay in ms
    TYPING_INDICATOR_DELAY: 300,  // Loading indicator delay
    ERROR_DISPLAY_TIME: 5000      // Error message duration
};
```

## 🎨 Customization

### Change Color Scheme
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00d9ff;      /* Cyan */
    --secondary-color: #ff006e;    /* Pink */
    --accent-color: #8338ec;       /* Purple */
    --background: #0a0e27;         /* Dark blue */
    --text-primary: #ffffff;       /* White */
    /* ... more colors ... */
}
```

### Change Model
In `script.js`, modify the API request:

```javascript
body: JSON.stringify({
    model: 'grok-2',              // Change this to other models
    messages: messages,
    stream: false,
    temperature: 0.7,
    max_tokens: 1024
})
```

Available Grok models:
- `grok-2` (Latest, most capable)
- `grok-beta`

### Customize Welcome Message
Edit the `showWelcomeSection()` function in `script.js` or modify the HTML in `index.html`.

## 🐛 Troubleshooting

### "API key not configured"
- Make sure you've entered your Grok API key
- Check that your API key is valid at https://console.x.ai/

### "401 Unauthorized"
- Your API key is invalid or expired
- Generate a new key from Grok console
- Make sure the key starts with "xai-" (or appropriate prefix)

### "429 Too Many Requests"
- You've hit the rate limit
- Wait a few minutes before trying again
- Implement rate limiting on your backend

### Messages not saving
- Check browser localStorage is enabled
- Clear browser cache and reload
- Check browser console for errors (F12 → Console tab)

### Slow responses
- Check your internet connection
- Grok API might be under heavy load
- Try a simpler prompt first

## 📊 Performance Tips

1. **Optimize message loading** - Don't load too much history
2. **Implement pagination** - Show messages in batches
3. **Use lazy loading** - Load images only when visible
4. **Cache responses** - Store frequently asked questions
5. **Minify CSS/JS** - For production deployment

## 🔐 Environment Variables

If using backend:

```bash
# Required
GROK_API_KEY=xai_xxxxxxxxxxxx

# Optional
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=production
LOG_LEVEL=info
```

## 📚 API Reference

### Grok API Endpoint
```
POST https://api.x.ai/v1/chat/completions
```

### Request Format
```javascript
{
    "model": "grok-2",
    "messages": [
        { "role": "user", "content": "Hello" },
        { "role": "assistant", "content": "Hi there!" }
    ],
    "stream": false,
    "temperature": 0.7,
    "max_tokens": 1024
}
```

### Response Format
```javascript
{
    "choices": [{
        "message": {
            "role": "assistant",
            "content": "Response text here"
        },
        "finish_reason": "stop"
    }],
    "usage": {
        "prompt_tokens": 10,
        "completion_tokens": 50,
        "total_tokens": 60
    }
}
```

## 📝 License

This chatbot is provided as-is for educational and personal use. Make sure to comply with Grok API terms and conditions.

## 🤝 Support

For issues with:
- **Grok API**: https://console.x.ai/ or https://x.ai/
- **This chatbot**: Review the troubleshooting section above
- **Browser issues**: Check browser console (F12) for errors

## 📖 Learning Resources

- [Grok API Documentation](https://docs.x.ai/)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [JavaScript Async/Await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises)
- [CSS Grid & Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS)

## 🎉 Features Roadmap

- [ ] Voice input/output
- [ ] Message export (PDF/JSON)
- [ ] Multiple conversations
- [ ] User authentication
- [ ] Rich text formatting
- [ ] Code syntax highlighting
- [ ] Message reactions
- [ ] Conversation sharing

## 💡 Pro Tips

1. **Save important conversations** - Use the browser's download feature
2. **Clear data regularly** - Use the clear button to remove old chats
3. **Experiment with prompts** - Try different question styles
4. **Use the sample prompts** - They're optimized for quick starts
5. **Check API usage** - Monitor your usage on the Grok console

---

Built with ❤️ using HTML, CSS, and JavaScript. No frameworks needed!
