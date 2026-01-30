// const express = require("express");
// const dotenv = require("dotenv");

// const { MongoClient } = require("mongodb");
// const app = express();
// dotenv.config();
// MongoClient.connect(process.env.Mongo_URI)
//   .then(() => {
//     console.log("Connected to MongoDB Server");
//   })
//   .catch((error) => {
//     console.log("Error connecting to MongoDB Server:", error);
//   });

// const PORT = 5000;
// console.log(process.env);

// app.listen(PORT, () => {
//   console.log(`Server Started and running at ${PORT}`);
// });

//--------------------------------------------------------------------------
const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require("mongoose");
const bodyPaser = require("body-parser");
const employeeRoutes = require("./routes/employeeRoutes");
const app = express();

const PORT = process.env.PORT || 5000;

dotEnv.config();
app.use(bodyPaser.json());
mongoose
  .connect(process.env.Mongo_URI)
  .then(() => {
    console.log("MongoDB connected Successfully!");
  })
  .catch((err) => {
    console.log(`${err}`);
  });

app.use("/employees", employeeRoutes);
app.listen(PORT, () => {
  console.log(`Server Started and running at ${PORT}`);
});
