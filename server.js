const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    const data = JSON.parse(
        fs.readFileSync(path.join(__dirname, "data.json"), "utf8")
    );

    res.render("index", { data });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});