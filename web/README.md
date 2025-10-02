# SecureChat Web Frontend

This is the web frontend for SecureChat, a modern end-to-end encrypted messaging application.

## Features

- User authentication (registration and login)
- Real-time messaging interface
- Responsive design for all devices
- End-to-end encryption UI indicators

## Technologies Used

- HTML5
- CSS3 (with modern features like CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Fetch API for backend communication

## Getting Started

To run the SecureChat application, you need to start both the backend server and open the frontend in a browser.

### Prerequisites

1. Go (1.19 or higher)
2. A terminal or command prompt

### Running the Backend Server Locally

1. Navigate to the backend directory:
   ```
   cd path/to/securechat/backend
   ```

2. Run the server:
   ```
   go run cmd/api/main.go
   ```

3. The server should start on `http://localhost:8080`

### Running the Frontend Locally

1. After starting the backend server, open `index.html` in your web browser
2. Click "Register" to create a new account
3. Or click "Login" to sign in with an existing account

## Deployment Options

### Deploying to Netlify (Frontend Only)

1. **Update API Configuration**:
   - Edit `app.js` and change the `API_BASE_URL` to point to your deployed backend
   - Example: `'https://your-securechat-backend.herokuapp.com/v1'`

2. **Deploy to Netlify**:
   - Sign up at [netlify.com](https://netlify.com)
   - Drag and drop the `frontend/web` folder to deploy
   - Or connect your GitHub repository

### Deploying Backend to Heroku

1. **Create a Heroku account** at [heroku.com](https://heroku.com)

2. **Install Heroku CLI**:
   - Download from [https://devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

3. **Prepare the backend for Heroku**:
   - Create a `Procfile` in the backend directory with:
     ```
     web: go run cmd/api/main.go
     ```

4. **Deploy to Heroku**:
   ```bash
   cd path/to/securechat/backend
   heroku create your-app-name
   git init
   heroku git:remote -a your-app-name
   git add .
   git commit -am "Deploy to Heroku"
   git push heroku master
   ```

### Deploying to GitHub Pages

1. **Update API Configuration**:
   - Edit `app.js` and change the `API_BASE_URL` to point to your deployed backend

2. **Deploy to GitHub Pages**:
   - Create a GitHub repository
   - Push the `frontend/web` contents to the repository
   - Enable GitHub Pages in repository settings

## Project Structure

```
web/
├── index.html          # Main HTML file
├── styles.css          # Stylesheet with all CSS
├── app.js              # Main JavaScript application
└── README.md           # This file
```

## API Integration

The frontend communicates with the backend API. The URL is configured automatically:
- Local development: `http://localhost:8080/v1`
- Production: Update `API_BASE_URL` in `app.js` to your deployed backend

Endpoints used:
- `POST /v1/auth/register` - User registration
- `POST /v1/auth/verify` - OTP verification
- `GET /v1/users/:id/keys` - Fetch user public keys
- `POST /v1/conversations` - Create conversations
- `POST /v1/messages` - Send messages
- `GET /v1/messages/sync` - Sync messages

## Troubleshooting

If you encounter issues during registration or login:

1. Make sure the backend server is running
2. Check the browser's developer console for error messages
3. Verify that there are no firewall or network issues blocking the connection
4. Ensure the `API_BASE_URL` in `app.js` points to the correct backend URL

## Future Improvements

When Node.js and npm are available, we plan to upgrade to:

- React with TypeScript
- Vite for build tooling
- WebRTC for voice/video calls
- WebSocket integration for real-time messaging
- State management with Redux or Context API
- Unit and integration tests