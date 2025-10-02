// DOM Elements
const app = document.getElementById('app');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const getStartedBtn = document.getElementById('get-started-btn');

// API Configuration
// Detect if we're running locally or on a deployed site
const isLocal = window.location.hostname === 'localhost' || 
                window.location.hostname === '127.0.0.1' ||
                window.location.hostname === '0.0.0.0';

// Set API base URL
// IMPORTANT: Update this to your actual backend URL when deploying
const API_BASE_URL = isLocal 
  ? 'http://localhost:8080/v1'
  : 'https://your-backend-url.com/v1'; // CHANGE THIS TO YOUR DEPLOYED BACKEND

// State
let currentUser = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    console.log('SecureChat Web App Loaded');
    
    loginBtn.addEventListener('click', showLogin);
    registerBtn.addEventListener('click', showRegister);
    getStartedBtn.addEventListener('click', showRegister);
});

// UI Functions
function showLogin() {
    const loginForm = `
        <div class="auth-modal">
            <div class="auth-form">
                <h2>Login to SecureChat</h2>
                <form id="login-form">
                    <div class="form-group">
                        <label for="email">Email or Phone</label>
                        <input type="text" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>
                    <button type="submit" class="btn primary">Login</button>
                </form>
                <p>Don't have an account? <a href="#" id="switch-to-register">Register</a></p>
            </div>
        </div>
    `;
    
    showAuthModal(loginForm);
    
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('switch-to-register').addEventListener('click', showRegister);
}

function showRegister() {
    const registerForm = `
        <div class="auth-modal">
            <div class="auth-form">
                <h2>Register for SecureChat</h2>
                <form id="register-form">
                    <div class="form-group">
                        <label for="username">Username</label>
                        <input type="text" id="username" name="username" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>
                    <button type="submit" class="btn primary">Register</button>
                </form>
                <p>Already have an account? <a href="#" id="switch-to-login">Login</a></p>
            </div>
        </div>
    `;
    
    showAuthModal(registerForm);
    
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('switch-to-login').addEventListener('click', showLogin);
}

function showAuthModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = content;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// API Functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        // Attempt to authenticate with the backend
        const response = await fetch(`${API_BASE_URL}/auth/verify`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user_id: 'temp_user_id', // In a real app, this would come from registration
                otp: '123456' // In a real app, this would be the actual OTP
            })
        });
        
        if (response.ok) {
            // For demo purposes, we'll just simulate a successful login
            currentUser = {
                id: 'user123',
                username: 'demo_user',
                email: email
            };
            
            // Close modal
            const modal = document.querySelector('.modal-overlay');
            if (modal) {
                document.body.removeChild(modal);
            }
            
            // Show success message
            alert('Login successful! Welcome to SecureChat.');
            
            // Redirect to chat interface
            showChatInterface();
        } else {
            const data = await response.json();
            throw new Error(data.error || `Login failed with status ${response.status}`);
        }
    } catch (error) {
        console.error('Login error:', error);
        
        // Provide more detailed error information
        let errorMessage = 'Login failed. ';
        
        if (error instanceof TypeError && error.message === 'Failed to fetch') {
            errorMessage += 'Unable to connect to the server. Please make sure the backend is running on http://localhost:8080';
        } else {
            errorMessage += error.message;
        }
        
        alert(errorMessage);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    
    try {
        // Register user with backend
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                email,
                phone
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            console.log('Registration successful:', data);
            
            // Close modal
            const modal = document.querySelector('.modal-overlay');
            if (modal) {
                document.body.removeChild(modal);
            }
            
            // Show success message
            alert(`Registration successful! Please check your ${email} for verification.`);
        } else {
            throw new Error(data.error || `Registration failed with status ${response.status}`);
        }
    } catch (error) {
        console.error('Registration error:', error);
        
        // Provide more detailed error information
        let errorMessage = 'Registration failed. ';
        
        if (error instanceof TypeError && error.message === 'Failed to fetch') {
            errorMessage += 'Unable to connect to the server. Please make sure the backend is running on http://localhost:8080';
        } else {
            errorMessage += error.message;
        }
        
        alert(errorMessage);
    }
}

function showChatInterface() {
    // For now, we'll just show a simple chat interface
    const chatInterface = `
        <div class="chat-container">
            <div class="chat-header">
                <h2>SecureChat</h2>
                <button id="logout-btn" class="btn">Logout</button>
            </div>
            <div class="chat-messages">
                <div class="message received">
                    <div class="message-content">
                        <p>Welcome to SecureChat! This is a demo message.</p>
                        <span class="timestamp">Just now</span>
                    </div>
                </div>
                <div class="message sent">
                    <div class="message-content">
                        <p>Hello! This is a sample reply.</p>
                        <span class="timestamp">Just now</span>
                    </div>
                </div>
            </div>
            <div class="chat-input">
                <input type="text" id="message-input" placeholder="Type a message...">
                <button id="send-btn" class="btn primary">Send</button>
            </div>
        </div>
    `;
    
    app.innerHTML = chatInterface;
    
    // Add event listeners for chat interface
    document.getElementById('logout-btn').addEventListener('click', showLogout);
    document.getElementById('send-btn').addEventListener('click', sendMessage);
    
    const messageInput = document.getElementById('message-input');
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const message = messageInput.value.trim();
    
    if (message) {
        // Add message to chat
        const messagesContainer = document.querySelector('.chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
                <span class="timestamp">Just now</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        
        // Clear input
        messageInput.value = '';
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

function showLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        location.reload();
    }
}