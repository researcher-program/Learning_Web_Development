
/*
Simple API
*/

const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [];

app.post("/add-user", (req, res) => {
  const user = req.body;
  users.push(user);
  res.json({ message: "User added", users });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));