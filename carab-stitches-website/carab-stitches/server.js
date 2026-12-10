
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static website files
app.use(express.static(__dirname));

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        site: "Carab Stitches"
    });
});

// Export app for Vercel
module.exports = app;

// Local development
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Carab Stitches running at http://localhost:${PORT}`);
    });
}
