const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

app.get('/api/intern', (req, res) => {
  res.json({
    name: "Rahul Sharma",
    referralCode: "rahul2025",
    donations: 1250
  });
});

app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: "Aditi Verma", donations: 1800 },
    { name: "Rahul Sharma", donations: 1250 },
    { name: "Neha Kapoor", donations: 950 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
