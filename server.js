const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const logger = require("./middleware/logger");
const urlRoutes = require("./routes/urlRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

mongoose.connect("mongodb://127.0.0.1:27017/urlshortener");

app.use("/", urlRoutes);

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
