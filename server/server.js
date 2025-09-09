const http = require('http');
const url = require('url');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const parseBody = (req) => {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
};

const setCorsHeaders = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader("Access-Control-Allow-Credentials", "true")
  res.setHeader("Access-Control-Max-Age", "1800");
};

const sendResponse = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
};

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});


db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Create tables
const createTables = () => {
  const userTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const prizeTable = `
    CREATE TABLE IF NOT EXISTS prizes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      probability DECIMAL(5,2) NOT NULL,
      color VARCHAR(7) NOT NULL
    )
  `;

  const winTable = `
    CREATE TABLE IF NOT EXISTS wins (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT,
      prize_id INT,
      won_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (prize_id) REFERENCES prizes(id)
    )
  `;

  db.query(userTable, (err) => {
    if (err) console.error('Error creating users table:', err);
  });

  db.query(prizeTable, (err) => {
    if (err) console.error('Error creating prizes table:', err);
    else {
      // Insert default prizes
      const prizes = [
        ['$100 Cash', 5.00, '#FF6B6B'],
        ['$50 Cash', 10.00, '#4ECDC4'],
        ['$25 Cash', 15.00, '#45B7D1'],
        ['$10 Cash', 20.00, '#96CEB4'],
        ['Free Coffee', 25.00, '#FFEAA7'],
        ['Try Again', 25.00, '#DDA0DD']
      ];
      
      db.query('SELECT COUNT(*) as count FROM prizes', (err, result) => {
        if (result[0].count === 0) {
          prizes.forEach(prize => {
            db.query('INSERT INTO prizes (name, probability, color) VALUES (?, ?, ?)', prize);
          });
        }
      });
    }
  });

  db.query(winTable, (err) => {
    if (err) console.error('Error creating wins table:', err);
  });
};

createTables();

const authenticateToken = (req) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return null;
  
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
};

const server = http.createServer(async (req, res) => {
  // Set CORS headers for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  const parsedUrl = url.parse(req.url, true);
  const { pathname } = parsedUrl;
  const method = req.method;

  if (method === 'OPTIONS') {
    res.writeHead(200, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  if (method === 'POST' && pathname === '/api/register') {
    const body = await parseBody(req);
    const { username, email, password } = body;
    
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      
      db.query(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, hashedPassword],
        (err, result) => {
          if (err) {
            console.log('err: '+ err);
            if (err.code === 'ER_DUP_ENTRY') {
              return sendResponse(res, 400, { error: 'Username or email already exists' });
            }
            return sendResponse(res, 500, { error: 'Registration failed' });
          }
          
          const token = jwt.sign({ id: result.insertId, username }, process.env.JWT_SECRET);
          sendResponse(res, 200, { token, user: { id: result.insertId, username, email } });
        }
      );
    } catch (error) {
      console.log('Error: '+ error)
      sendResponse(res, 500, { error: 'Registration failed' });
    }
  }
  
  else if (method === 'POST' && pathname === '/api/login') {
    const body = await parseBody(req);
    const { username, password } = body;
    
    db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
      if (err || results.length === 0) {
        return sendResponse(res, 400, { error: 'Invalid credentials' });
      }
      
      const user = results[0];
      const validPassword = await bcrypt.compare(password, user.password);
      
      if (!validPassword) {
        return sendResponse(res, 400, { error: 'Invalid credentials' });
      }
      
      const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET);
      sendResponse(res, 200, { token, user: { id: user.id, username: user.username, email: user.email } });
    });
  }
  
  else if (method === 'GET' && pathname === '/api/prizes') {
    db.query('SELECT * FROM prizes', (err, results) => {
      if (err) return sendResponse(res, 500, { error: 'Failed to fetch prizes' });
      sendResponse(res, 200, results);
    });
  }
  
  else if (method === 'POST' && pathname === '/api/spin') {
    const user = authenticateToken(req);
    if (!user) return sendResponse(res, 401, { error: 'Unauthorized' });
    
    db.query('SELECT * FROM prizes', (err, prizes) => {
      if (err) return sendResponse(res, 500, { error: 'Failed to fetch prizes' });
      
      const totalProbability = prizes.reduce((sum, prize) => sum + parseFloat(prize.probability), 0);
      const random = Math.random() * totalProbability;
      
      let currentProbability = 0;
      let selectedPrize = null;
      
      for (const prize of prizes) {
        currentProbability += parseFloat(prize.probability);
        if (random <= currentProbability) {
          selectedPrize = prize;
          break;
        }
      }
      
      db.query(
        'INSERT INTO wins (user_id, prize_id) VALUES (?, ?)',
        [user.id, selectedPrize.id],
        (err) => {
          if (err) console.error('Error recording win:', err);
        }
      );
      
      sendResponse(res, 200, selectedPrize);
    });
  }
  
  else if (method === 'GET' && pathname === '/api/wins') {
    const user = authenticateToken(req);
    if (!user) return sendResponse(res, 401, { error: 'Unauthorized' });
    
    db.query(
      `SELECT w.*, p.name as prize_name, p.color 
       FROM wins w 
       JOIN prizes p ON w.prize_id = p.id 
       WHERE w.user_id = ? 
       ORDER BY w.won_at DESC`,
      [user.id],
      (err, results) => {
        if (err) return sendResponse(res, 500, { error: 'Failed to fetch wins' });
        sendResponse(res, 200, results);
      }
    );
  }
  
  else {
    sendResponse(res, 404, { error: 'Not found' });
  }
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});