import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import nodemailer from "nodemailer";
import Submission from "./models/Submission.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Database Connection
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/devgrow";
mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Email Transporter (Placeholder - needs real env variables)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Routes
app.get("/", (req, res) => {
  res.json({ message: "DevGrow API is running! 🚀" });
});

// POST Contact Form
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // 1. Save to Database (PRIMARY)
    const newSubmission = new Submission({ name, email, phone, message });
    await newSubmission.save();

    // 2. Send Email Notification (SECONDARY - handles its own errors)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_TO || process.env.EMAIL_USER,
          subject: `NEW LEAD: ${name} from DevGrow`,
          html: `
            <h3>New Lead Received!</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong> ${message}</p>
          `,
        };
        await transporter.sendMail(mailOptions);
        console.log("📧 Email notification sent!");
      } catch (emailError) {
        console.error("⚠️ Email Error (Database saved anyway):", emailError.message);
      }
    }

    res.status(201).json({ success: true, message: "Lead saved successfully!" });
  } catch (error) {
    console.error("❌ Database/Critical Error:", error);
    res.status(500).json({ success: false, message: "Server error. Could not save lead." });
  }
});

// GET All Submissions (Leads)
app.get("/api/submissions", async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ success: false, message: "Error fetching leads." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
