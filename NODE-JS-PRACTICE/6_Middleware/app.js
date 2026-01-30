const express = require("express");

const app = express();

const port = 5100;

const firstHandler = (req, res, next) => {
  if (10 > 20) {
    next();
  }
};

app.get("/home", firstHandler, (req, res) => {
  res.send("This is home page");
});
app.get("/About", firstHandler, (req, res) => {
  res.send("This is About page");
});
app.get("/user/121", (req, res) => {
  res.send("This is user 121 page");
});

app.listen(port, () => {
  console.log("Server started and running successfully!");
});
