/*
  BACKEND EXAMPLE - HOW TO SECURELY SERVE API KEY
  
  This is a Node.js/Express example showing how to set up a backend
  to securely serve the Grok API key to your frontend.
  
  NOTE: This file is NOT required for the HTML/CSS/JavaScript chatbot to work.
  It's provided as a reference for production deployment.
*/

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Endpoint to get Grok API key (with authentication)
app.get('/api/grok-api-key', (req, res) => {
    // In production, add proper authentication here
    // Example: validate JWT token, session, etc.
    
    const grokApiKey = process.env.GROK_API_KEY;
    
    if (!grokApiKey) {
        return res.status(500).json({
            error: 'API key not configured on server'
        });
    }
    
    // Return a limited-use token or the key itself
    // For enhanced security, you can:
    // 1. Rotate keys regularly
    // 2. Use different keys for different users
    // 3. Set rate limits per user
    // 4. Log API usage
    
    res.json({
        apiKey: grokApiKey,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60).toISOString() // 1 hour expiry
    });
});

// Endpoint to proxy Grok API requests (more secure approach)
app.post('/api/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        
        // Validate input
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: 'Invalid messages format' });
        }
        
        // Add any additional security checks here
        // Example: rate limiting, input validation, etc.
        
        // Call Grok API from backend (API key is never exposed to frontend)
        const response = await fetch('https://api.x.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROK_API_KEY}`
            },
            body: JSON.stringify({
                model: 'grok-2',
                messages: messages,
                stream: false,
                temperature: 0.7,
                max_tokens: 1024
            })
        });
        
        if (!response.ok) {
            throw new Error(`Grok API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
        
    } catch (error) {
        console.error('Chat API Error:', error);
        res.status(500).json({
            error: 'Failed to process chat request'
        });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

/*
  ALTERNATIVE: Modify frontend script.js to use the proxy endpoint
  
  Replace the direct API call in script.js with:
  
  async function sendToGrokAPI(userMessage) {
      // ... existing code ...
      
      try {
          const response = await fetch('/api/chat', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                  messages: messages
              })
          });
          
          // ... rest of the code ...
      }
  }
  
  This way, the API key is never exposed to the frontend.
*/
