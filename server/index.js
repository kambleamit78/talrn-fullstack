const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Talrn Backend is running!");
});

const otpStore = {};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post("/send-otp", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 };

  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Talrn OTP Verification",
    text: `Your OTP is: ${otp} (valid 5 minutes)`,
  }, (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to send OTP" });
    res.json({ success: true, message: "OTP sent successfully" });
  });
});

app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore[email];

  if (!record) return res.status(400).json({ success: false, message: "No OTP sent for this email" });
  if (record.expires < Date.now()) return res.status(400).json({ success: false, message: "OTP expired" });
  if (record.otp !== otp) return res.status(400).json({ success: false, message: "Invalid OTP" });

  delete otpStore[email];
  res.json({ success: true, message: "OTP verified successfully" });
});

app.post("/register", (req, res) => {
  console.log("User Registered:", req.body);
  res.json({ success: true, message: "User registered successfully" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
