
/*
Handling JSON File
*/

app.use(express.json());

app.post("/data", (req, res) => {
  const received = req.body;
  res.json({ message: "Data received!",
     data: received });
});

// Test with "Postman" or "fetch API"