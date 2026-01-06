const express = require('express');
const path = require('path');
const app = express();
const port = 3001; // Should match the port in the shell's webpack config

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Profile app listening on port ${port}`);
});
