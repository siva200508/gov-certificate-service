const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err.message));

const requestSchema = new mongoose.Schema({
  name: String,
  phone: String,
  service: String,
  message: String,
  status: { type: String, default: "Pending" },
  date: { type: Date, default: Date.now }
});

const Request = mongoose.model("Request", requestSchema);

app.post("/api/requests", async (req, res) => {
  try {
    const newRequest = new Request(req.body);
    await newRequest.save();
    res.json({ message: "Request Submitted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

app.get("/api/requests", async (req, res) => {
  const requests = await Request.find().sort({ date: -1 });
  res.json(requests);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));