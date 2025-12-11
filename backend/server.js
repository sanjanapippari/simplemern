const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log("MongoDB Connection Error:", err.message));

// Schema and Model
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});
const User = mongoose.model("User", UserSchema);

// ROUTES
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

app.post("/create", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send({ message: "User Created" });
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
