# Al Ansari Wallet - Spin & Win

A full-stack React.js application with a spin wheel game for winning prizes, featuring user authentication and MySQL database integration.

## Features

- 🎯 Interactive spin wheel with weighted probability system
- 🔐 User authentication (login/register) with JWT
- 🏆 Prize tracking and win history
- 🎨 Responsive design with Tailwind CSS
- 🏪 Al Ansari Wallet branding and navigation
- 📱 Mobile-friendly interface

## Tech Stack

**Frontend:**
- React.js 18
- Tailwind CSS
- Axios for API calls
- React Router for navigation

**Backend:**
- Pure Node.js HTTP server
- MySQL database
- JWT authentication
- bcryptjs for password hashing

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL server (v8.0 or higher)
- npm or yarn

### 1. Clone and Navigate

```bash
git clone <repository-url>
cd SpinWheel
```

### 2. Backend Setup

#### Install Backend Dependencies
```bash
# Install server dependencies
npm install mysql2 bcryptjs jsonwebtoken dotenv axios
```

#### Environment Configuration
Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=spin_wheel_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Server Configuration
PORT=3001
```

#### Database Setup
1. **Start MySQL server**
2. **Create database:**
   ```sql
   CREATE DATABASE spin_wheel_db;
   ```
3. **Update credentials** in `.env` file with your MySQL username/password
4. **Tables will be created automatically** when you start the server

#### Start Backend Server
```bash
# From root directory
node server/server.js
```

Server will run on: http://localhost:3001

### 3. Frontend Setup

#### Install Frontend Dependencies
```bash
# Install dependencies
npm install axios
```

#### Frontend Configuration
The client is configured with:
- **Proxy**: Automatically forwards API calls to Node.js backend (http://localhost:3001)
- **Tailwind CSS**: Pre-configured for styling
- **React Router**: For navigation
- **Axios**: For API communication
- **Context API**: For state management and authentication

#### Start Frontend Development Server
```bash
# From client directory
npm start
```

Frontend will run on: http://localhost:3000

### 4. Running Both Servers

#### Option 1: Separate Terminals
```bash
# Terminal 1 - Backend
node server/server.js

# Terminal 2 - Frontend
cd client && npm start
```

#### Option 2: Using Concurrently (Recommended)
```bash
# Install concurrently globally
npm install -g concurrently

# From root directory, add to package.json scripts:
"dev": "concurrently \"node server/server.js\" \"cd client && npm start\""

# Then run:
npm run dev
```

### 5. Verify Setup

1. **Backend Health Check**: Visit http://localhost:3001/api/prizes
2. **Frontend**: Visit http://localhost:3000
3. **Database**: Check if tables are created in `spin_wheel_db`

### 6. Production Build

```bash
# Build frontend for production
cd client
npm run build

# Serve static files from Node.js server:
# Add file serving logic to server.js for production
```

## Database Schema

The application automatically creates the following tables:

- **users**: User accounts with authentication
- **prizes**: Available prizes with probabilities and colors
- **wins**: User win history

## Default Prizes

- $100 Cash (5% chance)
- $50 Cash (10% chance)
- $25 Cash (15% chance)
- $10 Cash (20% chance)
- Free Coffee (25% chance)
- Try Again (25% chance)

## Project Structure

```
SpinWheel/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
├── server/
│   └── server.js          # Node.js HTTP server
├── .env                   # Environment variables
├── package.json           # Root package.json
└── README.md
```

## API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/prizes` - Get all prizes
- `POST /api/spin` - Spin the wheel (authenticated)
- `GET /api/wins` - Get user's win history (authenticated)

## Troubleshooting

### Common Issues

**Database Connection Error:**
```bash
# Check MySQL service
sudo service mysql start  # Linux
brew services start mysql # macOS

# Verify credentials in .env file
# Test connection: mysql -u root -p
```

**Port Already in Use:**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or change PORT in .env file
```

**Frontend API Calls Failing:**
- Ensure backend is running on port 3001
- Check proxy configuration in client/package.json
- Verify CORS headers are set in server.js

**JWT Token Issues:**
- Ensure JWT_SECRET is set in .env
- Clear browser localStorage if needed
- Check token expiration (no expiry set by default)

### Development Tips

- Use browser DevTools Network tab to debug API calls
- Check server console for database errors
- MySQL tables are created automatically on first run
- Default prizes are inserted automatically

## Usage

1. Register a new account or login with existing credentials
2. Click "SPIN NOW!" to spin the wheel
3. Watch the wheel spin and see your prize result
4. View your win history in the sidebar
5. Navigate using the Al Ansari Wallet branded navbar

## Customization

- Modify prizes in `server/server.js`
- Update colors and branding in `client/tailwind.config.js`
- Customize wheel appearance in `client/src/components/SpinWheel.js`

## License

This project is for demonstration purposes.