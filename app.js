const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('CI/CD Pipeline Working Successfully!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
