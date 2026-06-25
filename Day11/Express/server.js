
/*
Basic Server Example
*/

// server.js
const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello World from Server!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// 1. Run with: node server.js
// 2. Open http://localhost:3000 → see message