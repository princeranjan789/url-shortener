const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const urlRoutes = require("./routes/urlRoutes");
const Url = require("./models/Url");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/url", urlRoutes);

// Redirect Route
app.get("/:shortCode", async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ message: "URL not found" });
    }

    // Expiry Check
    if (url.expiresAt && url.expiresAt < new Date()) {
      return res.status(400).json({ message: "Link expired" });
    }

    // Click Counter
    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);