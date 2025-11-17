const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 1. Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/portfolioDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// 2. Create schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  date: { type: Date, default: Date.now },
});

// 3. Create model
const Contact = mongoose.model("Contact", ContactSchema);

// 4. API endpoint to save messages
app.post("/api/contact", async (req, res) => {
  const data = new Contact(req.body);
  await data.save();
  res.send({ success: true, message: "Message saved!" });
});

// 5. Start server
app.listen(5000, () => console.log("Server running on port 5000"));
