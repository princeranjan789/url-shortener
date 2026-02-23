const { nanoid } = require("nanoid");
const Url = require("../models/Url");

exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl, expiryMinutes } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ message: "URL is required" });
    }

    const shortCode = nanoid(6);

    let expiresAt = null;

    if (expiryMinutes) {
      expiresAt = new Date(Date.now() + expiryMinutes * 60000);
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      expiresAt,
    });

    res.status(201).json({
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};