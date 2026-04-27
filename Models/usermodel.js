const mongoose = require("mongoose"); // Import the mongoose module
// All take from here: https://www.npmjs.com/package/mongoose
const Schema = mongoose.Schema; // Create a new schema for our blog post
// Define the schema for a blog post, which includes fields for name, place, and age
const BlogPost = new Schema({
  name: String,
  place: String,
  age: Number,
});

const MyModel = mongoose.model("users", BlogPost); // Create a model from the schema and export it for use in other parts of the application
module.exports = MyModel; 