const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname)));
app.get("/health", (_req,res) => res.json({status:"ok",site:"Carab Stitches"}));
app.listen(PORT, () => console.log(`Carab Stitches running at http://localhost:${PORT}`));