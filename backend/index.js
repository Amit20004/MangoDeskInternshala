const express = require("express");
const cors = require("cors");
require("dotenv").config();

const summarizeRoute = require("./routes/summarizeRoute");
const emailRoute = require("./routes/emailRoute");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/summarize", summarizeRoute);
app.use("/api/email", emailRoute);

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
