const express = require("express");
require("./database/db"); // Import the database connection from the db.js file
const cors = require("cors");
let myModel = require("./Models/usermodel"); // Import the user model from the usermodel.js file
const app = express();
const port = 9000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded());

app.get("/api/users", async (req, res) => {
  // res.send("Fetching users...");
  try {
    let result = await myModel.find(); // Retrieve all users from the database using the user model
    res.send(result); // Send the retrieved users as the response
  } catch (error) {
    res.send(error); // If an error occurs, send the error as the response
  }
});
app.post("/api/users", async (req, res) => {
  // res.send("Creating user...");
  try {
    let instance = new myModel(req.body); // Create a new instance of the user model using the data from the request body
    let result = await instance.save(); // Save the new user instance to the database and wait for the result
    res.send("User created successfully"); // Send a success message as the response if the user is created successfully
  } catch (error) {
    res.send(error); // If an error occurs, send the error as the response
  }
});
app.put("/api/users/:userid", async (req, res) => {
  // res.send("Updating user...");
  try {
    let result = await myModel.findByIdAndUpdate(req.params.userid, req.body); // Find the user by ID and update it with the data from the request body using the user model
    res.send("User updated successfully"); // Send a success message as the response if the user is updated successfully
  } catch (error) {}
});
app.delete("/api/users/:userid", async (req, res) => {
  // res.send("Deleting user...");
  try {
    let result = await myModel.findByIdAndDelete(req.params.userid); // Find the user by ID and delete it from the database using the user model
    res.send("User deleted successfully"); // Send a success message as the response if the user is deleted successfully
  } catch (error) {
    res.send(error);
  }
});

app.get("/showusers", async (req, res) => {
  try {
    let result = await myModel.find(); // Retrieve all users from the database using the user model
    res.render("showuser.ejs", { data: result }); // Render the showuser.ejs view and pass the retrieved users as data to be displayed in the view
  } catch (error) {
    res.send(error); // If an error occurs, send the error as the response
  }
});
app.get("/addusers", async (req, res) => {
  res.render("adduser.ejs"); // Render the adduser.ejs view when the /addusers route is accessed
});

app.post("/useractions", async (req, res) => {
  try {
    let instance = new myModel(req.body);
    let result = await instance.save();
    res.redirect("/showusers"); // Redirect to the /showusers route after successfully creating a new user
  } catch (error) {
    res.send(error);
  }
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
