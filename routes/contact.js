
const express = require("express");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");

const router = express.Router();

// Limit contact form submissions
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5
});

// Gmail transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Display contact page
router.get("/", (req, res) => {
    res.render("pages/contact", {
        pageTitle: "Contact Me | Keshab Kadal",
        success: req.query.success === "1",
        error: req.query.error === "1"
    });
});

// Receive contact form messages
router.post("/", contactLimiter, async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.redirect("/contact?error=1");
        }

        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!validEmail.test(email)) {
            return res.redirect("/contact?error=1");
        }

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: `Portfolio Message: ${subject}`,
            text: `Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`
        });

        res.redirect("/contact?success=1");

    } catch (error) {
        console.error("Email sending error:", error);
        res.redirect("/contact?error=1");
    }
});

module.exports = router;
