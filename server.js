
// Load environment variables
require("dotenv").config();

const express = require("express");
const path = require("path");
const helmet = require("helmet");

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// Parse incoming form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS as the template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Import contact routes
const contactRoutes = require("./routes/contact");

// =========================================
// HOME PAGE
// =========================================

app.get("/", (req, res) => {
    res.render("index", {
        pageTitle: "Keshab Kadal | Personal Portfolio"
    });
});

// =========================================
// ABOUT PAGE
// =========================================

app.get("/about", (req, res) => {
    res.render("pages/about", {
        pageTitle: "About Me | Keshab Kadal"
    });
});

// =========================================
// PROJECTS PAGE
// =========================================

app.get("/projects", (req, res) => {
    res.render("pages/projects", {
        pageTitle: "My Projects | Keshab Kadal"
    });
});

// =========================================
// CONTACT ROUTES
// =========================================

app.use("/contact", contactRoutes);

// =========================================
// BLOG MAIN PAGE
// =========================================

app.get("/blog", (req, res) => {
    res.render("blog/blog", {
        pageTitle: "Blog | Keshab Kadal",
        pageDescription: "Explore articles about web development, JavaScript, Node.js and technology."
    });
});

// =========================================
// BLOG ARTICLE ROUTES
// =========================================

app.get("/blog/web-development", (req, res) => {
    res.render("blog/articles/web-development", {
        pageTitle: "Getting Started with Web Development | Keshab Kadal",
        pageDescription: "Learn the fundamentals of HTML, CSS and JavaScript."
    });
});

app.get("/blog/javascript", (req, res) => {
    res.render("blog/articles/javascript", {
        pageTitle: "Why JavaScript Is Important | Keshab Kadal",
        pageDescription: "Discover why JavaScript is important in web development."
    });
});

app.get("/blog/nodejs", (req, res) => {
    res.render("blog/articles/nodejs", {
        pageTitle: "Introduction to Node.js | Keshab Kadal",
        pageDescription: "Learn about Node.js and server-side development."
    });
});

// =========================================
// HEALTH CHECK
// =========================================

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Portfolio server is running"
    });
});

// =========================================
// 404 HANDLER
// Keep this AFTER all routes
// =========================================

app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// =========================================
// ERROR HANDLER
// Keep this as the LAST middleware
// =========================================

app.use((err, req, res, next) => {
    console.error("Server Error:", err);
    res.status(500).send("Internal Server Error");
});

// =========================================
// START SERVER
// =========================================

app.listen(PORT, () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
});
