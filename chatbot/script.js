// Configuration
const CONFIG = {
    MAX_CHARS: 2000,
    AUTO_SCROLL_DELAY: 100,
    TYPING_INDICATOR_DELAY: 300,
    ERROR_DISPLAY_TIME: 5000
};

// DOM Elements
const messagesContainer = document.getElementById('messagesContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const charCount = document.getElementById('charCount');
const statusIndicator = document.getElementById('statusIndicator');
const errorContainer = document.getElementById('errorContainer');
const loadingOverlay = document.getElementById('loadingOverlay');

// State Management
let conversationHistory = [];
let isLoading = false;
let apiKey = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    setupEventListeners();
    fetchApiKey();
    loadConversationHistory();
}

// Event Listeners
function setupEventListeners() {
    sendBtn.addEventListener('click', handleSendMessage);
    userInput.addEventListener('keydown', handleInputKeydown);
    userInput.addEventListener('input', handleInputChange);
    clearBtn.addEventListener('click', handleClearConversation);

    messagesContainer.addEventListener('click', handleSamplePromptClick);
}

function handleInputKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
}

function handleInputChange(e) {
    const length = e.target.value.length;
    charCount.textContent = Math.min(length, CONFIG.MAX_CHARS);

    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
}

function handleSamplePromptClick(e) {
    if (e.target.classList.contains('prompt-btn')) {
        userInput.value = e.target.dataset.prompt;
        userInput.style.height = 'auto';
        userInput.focus();
    }
}

function handleClearConversation() {
    if (confirm('Are you sure you want to clear the conversation?')) {
        conversationHistory = [];
        localStorage.removeItem('conversationHistory');
        clearMessages();
        showWelcomeSection();
        updateStatus('Ready', 'default');
    }
}

// API Key Management
function fetchApiKey() {
    const storedKey = localStorage.getItem('groqApiKey');

    if (storedKey) {
        apiKey = storedKey;
        updateStatus('Ready', 'default');
    } else {
        promptForApiKey();
    }
}

function promptForApiKey() {
    const key = prompt(
        'Please enter your Groq API key:\n\n' +
        'Example: gsk_xxxxxxxxxxxxxxxxxxxxxxxxx'
    );

    if (key) {
        apiKey = key.trim();
        localStorage.setItem('groqApiKey', apiKey);
        updateStatus('Ready', 'default');
    } else {
        showError('API key is required to use the chatbot.');
        updateStatus('Error', 'error');
    }
}

// Message Handling
function handleSendMessage() {
    const message = userInput.value.trim();

    if (!message) {
        showError('Please enter a message');
        return;
    }

    if (message.length > CONFIG.MAX_CHARS) {
        showError(`Message exceeds ${CONFIG.MAX_CHARS} character limit`);
        return;
    }

    if (!apiKey) {
        showError('API key not configured.');
        return;
    }

    if (isLoading) {
        showError('Please wait for the current message to complete');
        return;
    }

    const welcomeSection = messagesContainer.querySelector('.welcome-section');
    if (welcomeSection) {
        welcomeSection.remove();
    }

    addMessage(message, 'user');

    userInput.value = '';
    userInput.style.height = 'auto';
    charCount.textContent = '0';

    sendToGroqAPI(message);
}

function addMessage(text, role) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const timestamp = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = timestamp;

    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);

    messagesContainer.appendChild(messageDiv);

    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, CONFIG.AUTO_SCROLL_DELAY);

    conversationHistory.push({
        role,
        content: text,
        timestamp
    });

    saveConversationHistory();
}

// GROQ API
async function sendToGroqAPI(userMessage) {
    isLoading = true;
    updateStatus('Thinking...', 'loading');
    showLoadingOverlay(true);
    disableInput();

    try {
        const messages = conversationHistory
            .filter(msg => msg.role === 'user' || msg.role === 'assistant')
            .map(msg => ({
                role: msg.role,
                content: msg.content
            }));

        const response = await fetch(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'llama-3.1-8b-instant',
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 1024
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error('Groq Error Response:', data);

            throw new Error(
                data.error?.message ||
                `HTTP ${response.status}`
            );
        }

        console.log('Groq Success Response:', data);

        const assistantMessage =
            data?.choices?.[0]?.message?.content;

        if (!assistantMessage) {
            throw new Error('No response generated by model.');
        }

        addMessage(assistantMessage, 'assistant');
        updateStatus('Ready', 'default');

    } catch (error) {
        console.error('Groq API Error:', error);

        let errorMessage = error.message;

        if (error.message.includes('401')) {
            errorMessage =
                'Invalid Groq API key.';
        } else if (error.message.includes('429')) {
            errorMessage =
                'Rate limit exceeded.';
        } else if (error.message.includes('500')) {
            errorMessage =
                'Groq server error.';
        }

        showError(errorMessage);
        updateStatus('Error', 'error');

        addMessage(
            `⚠️ ${errorMessage}`,
            'assistant'
        );

    } finally {
        isLoading = false;
        showLoadingOverlay(false);
        enableInput();
        userInput.focus();
    }
}

// UI Utilities
function disableInput() {
    userInput.disabled = true;
    sendBtn.disabled = true;
}

function enableInput() {
    userInput.disabled = false;
    sendBtn.disabled = false;
}

function showLoadingOverlay(show) {
    if (show) {
        loadingOverlay.classList.add('active');
    } else {
        loadingOverlay.classList.remove('active');
    }
}

function updateStatus(text, type = 'default') {
    statusIndicator.textContent = text;
    statusIndicator.className = 'status-indicator';

    if (type !== 'default') {
        statusIndicator.classList.add(type);
    }
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = '⚠️ ' + message;

    errorContainer.appendChild(errorDiv);

    setTimeout(() => {
        errorDiv.style.animation =
            'slideInRight 0.3s ease-out reverse';

        setTimeout(() => errorDiv.remove(), 300);
    }, CONFIG.ERROR_DISPLAY_TIME);
}

function clearMessages() {
    messagesContainer.innerHTML = '';
}

function showWelcomeSection() {
    const welcomeHTML = `
        <div class="welcome-section">
            <div class="welcome-icon">🤖</div>
            <h2>Welcome to Groq Chat</h2>
            <p>Powered by Llama 3.1</p>

            <div class="sample-prompts">
                <div class="prompt-label">Try asking:</div>

                <div class="prompt-grid">
                    <button class="prompt-btn" data-prompt="What is artificial intelligence?">
                        What is AI?
                    </button>

                    <button class="prompt-btn" data-prompt="Explain machine learning in simple terms">
                        Machine Learning
                    </button>

                    <button class="prompt-btn" data-prompt="How do neural networks work?">
                        Neural Networks
                    </button>

                    <button class="prompt-btn" data-prompt="What are the applications of deep learning?">
                        Deep Learning Apps
                    </button>
                </div>
            </div>
        </div>
    `;

    messagesContainer.innerHTML = welcomeHTML;
}

// Storage Management
function saveConversationHistory() {
    try {
        localStorage.setItem(
            'conversationHistory',
            JSON.stringify(conversationHistory)
        );
    } catch (error) {
        console.warn(
            'Could not save conversation history:',
            error
        );
    }
}

function loadConversationHistory() {
    try {
        const stored =
            localStorage.getItem('conversationHistory');

        if (stored) {
            conversationHistory = JSON.parse(stored);

            clearMessages();

            conversationHistory.forEach(msg => {
                addMessage(msg.content, msg.role);
            });
        }
    } catch (error) {
        console.warn(
            'Could not load conversation history:',
            error
        );

        conversationHistory = [];
    }
}

document.addEventListener('submit', (e) => {
    if (e.target.tagName === 'FORM') {
        e.preventDefault();
    }
});