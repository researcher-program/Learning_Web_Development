
/*
Requirement:
*/
/*
Installing & Connecting : npm install mongodb
*/

// Save Users

const express = require("express");
const { MongoClient } = require("mongodb");
const app = express();
const PORT = 3000;

app.use(express.json());

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let collection;

async function connectDB() {
  await client.connect();
  const db = client.db("myApp");
  collection = db.collection("users");
}

connectDB();


app.post("/add-user", async (req, res) => {
  const user = req.body;
  const result = await collection.insertOne(user);
  res.json({ message: "User added", id: result.insertedId });
});

app.get("/users", async (req, res) => {
  const users = await collection.find({}).toArray();
  res.json(users);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));