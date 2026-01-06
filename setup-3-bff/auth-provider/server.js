const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3005;
const SECRET_KEY = 'your_super_secret_key_that_is_definitely_not_in_source_code';

app.use(cors());
app.use(express.json());

app.post('/issue-token', (req, res) => {
  const { username, password } = req.body;
  if (username === 'user' && password === 'password') {
    const token = jwt.sign({ sub: username, role: 'user' }, SECRET_KEY, { expiresIn: '1h' });
    return res.json({ token });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

app.listen(PORT, () => console.log(`Auth Provider (for BFF) listening on port ${PORT}`));
