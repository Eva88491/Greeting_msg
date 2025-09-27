const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/home', (req, res) => {
  res.send('<h1>Welcome to your dashboard!</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
