const express = require("express");

const app = express();
const PORT = 3000;

//Middleware to read JSON data
app.use(express.json());

//import routes
const taskRoutes = require("./routes/tasks");

//Use the routes
app.use("/tasks", taskRoutes);

//Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Task API!"
  });
});

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);

});