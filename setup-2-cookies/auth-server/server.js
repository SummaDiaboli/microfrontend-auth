const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3004;
const SECRET_KEY = 'your_super_secret_key_that_is_definitely_not_in_source_code';

app.use(cors({ credentials: true, origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(cookieParser());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'user' && password === 'password') {
    const token = jwt.sign({ sub: username, role: 'user' }, SECRET_KEY, { expiresIn: '1h' });
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: false, // In production, this should be true and you must use HTTPS
      sameSite: 'Lax',
      maxAge: 3600000, // 1 hour
    });
    return res.json({ message: 'Login successful' });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

app.post('/logout', (req, res) => {
  res.clearCookie('auth_token');
  res.json({ message: 'Logout successful' });
});

app.get('/protected', (req, res) => {
  const token = req.cookies.auth_token;
  if (!token) return res.sendStatus(401);
  try {
    const user = jwt.verify(token, SECRET_KEY);
    res.json({ message: `Welcome ${user.sub}, you have accessed protected data via cookie!` });
  } catch (error) {
    res.sendStatus(403);
  }
});

app.listen(PORT, () => console.log(`Auth Server 2 (Cookies) listening on port ${PORT}`));
