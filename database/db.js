const mongoose = require("mongoose");
mongoose            // Connect to the MongoDB database using the connection string
  .connect("mongodb://127.0.0.1:27017/cdac")
  .then(() => console.log("Connected!"));