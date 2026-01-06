const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3003;
const SECRET_KEY = 'your_super_secret_key_that_is_definitely_not_in_source_code';

app.use(cors());
app.use(express.json());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // In a real application, you would validate the user from a database
  if (username === 'user' && password === 'password') {
    const token = jwt.sign({ sub: username, role: 'user' }, SECRET_KEY, { expiresIn: '1h' });
    return res.json({ message: 'Login successful', token });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

app.get('/protected', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.sendStatus(401);
  const token = authHeader.split(' ')[1];
  try {
    const user = jwt.verify(token, SECRET_KEY);
    res.json({ message: `Welcome ${user.sub}, you have accessed protected data!` });
  } catch (error) {
    res.sendStatus(403);
  }
});

app.listen(PORT, () => console.log(`Auth Server 1 (Local Storage) listening on port ${PORT}`));
