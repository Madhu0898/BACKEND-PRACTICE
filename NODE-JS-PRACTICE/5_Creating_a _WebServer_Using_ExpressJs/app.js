const express = require("express");

const app = express();
const port = 5680;

app.get("/apple", (req, res) => {
  res.send("Apple is red in color");
});

app.listen(port, () => {
  console.log("Server started and running successfully!");
});
