const express = require("express");
const router = express.Router();
const Url = require("../models/Url");
const crypto = require("crypto");

// POST /api/v1/shorten
router.post("/shorten", async (req, res) => {
  try {
    const { url, validity, shortcode } = req.body;
    const code = shortcode || crypto.randomBytes(4).toString("hex");
    const expiry = new Date(Date.now() + (validity || 30) * 60000);

    const newUrl = new Url({ originalUrl: url, shortcode: code, expiry });
    await newUrl.save();

    res.json({
      shortLink: `${req.protocol}://${req.get("host")}/${code}`,
      expiry
    });
  } catch (err) {
    res.status(400).json({ error: "Shortcode already exists or invalid data" });
  }
});

// GET /:shortcode
router.get("/:shortcode", async (req, res) => {
  const urlData = await Url.findOne({ shortcode: req.params.shortcode });

  if (!urlData || urlData.expiry < new Date()) {
    return res.status(404).json({ error: "Link expired or not found" });
  }

  // log click
  urlData.clicks.push({
    ip: req.ip,
    browser: req.headers["user-agent"],
    referrer: req.get("referrer") || "Direct"
  });
  await urlData.save();

  res.redirect(urlData.originalUrl);
});

// GET /api/v1/analytics/:shortcode
router.get("/api/v1/analytics/:shortcode", async (req, res) => {
  const urlData = await Url.findOne({ shortcode: req.params.shortcode });
  if (!urlData) return res.status(404).json({ error: "Not found" });

  res.json({
    originalUrl: urlData.originalUrl,
    createdAt: urlData.createdAt,
    expiry: urlData.expiry,
    totalClicks: urlData.clicks.length,
    clicks: urlData.clicks
  });
});

module.exports = router;
