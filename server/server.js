// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Temporary OTP storage
const otpStore = {};

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail app password
  },
});

// Send OTP
app.post("/send-otp", (req, res) => {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({ success: false, message: "Email required" });

  const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
  otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 }; // valid 5 min

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Talrn OTP Verification",
    text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error("Nodemailer error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Failed to send OTP: " + err.message });
    }
    console.log("OTP sent:", info.response);
    res.json({ success: true, message: "OTP sent successfully" });
  });
});

// Verify OTP
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore[email];

  if (!record)
    return res
      .status(400)
      .json({ success: false, message: "No OTP sent for this email" });

  if (record.expires < Date.now())
    return res.status(400).json({ success: false, message: "OTP expired" });

  if (record.otp.toString() !== otp)
    return res.status(400).json({ success: false, message: "Invalid OTP" });

  delete otpStore[email];
  res.json({ success: true, message: "OTP verified successfully" });
});

// Register (optional, just logs user for now)
app.post("/register", (req, res) => {
  console.log("User Registered:", req.body);
  res.json({ success: true, message: "User registered successfully" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
