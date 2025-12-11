import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true}));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/about", (req, res) => {
    res.render("about.ejs");
});

app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});

app.post("/Earth", (req, res) => {
    res.render("earth.ejs");
});

app.post("/Aries", (req, res) => {
    res.render("aries.ejs");
});

app.post("/Ceres", (req, res) => {
    res.render("ceres.ejs");
});

app.post("/Europa", (req, res) => {
    res.render("europa.ejs");
});

app.post("/Ganymede", (req, res) => {
    res.render("ganymede.ejs");
});

app.post("/Io", (req, res) => {
    res.render("io.ejs");
});

app.post("/Callisto", (req, res) => {
    res.render("callisto.ejs");
});

app.post("/Titan", (req, res) => {
    res.render("titan.ejs");
});

app.post("/Iapetus", (req, res) => {
    res.render("iapetus.ejs");
});

app.post("/Rhea", (req, res) => {
    res.render("rhea.ejs");
});

app.post("/Tethys", (req, res) => {
    res.render("tethys.ejs");
});

app.post("/Dione", (req, res) => {
    res.render("dione.ejs");
});

app.post("/Ariel", (req, res) => {
    res.render("ariel.ejs");
});

app.post("/Oberon", (req, res) => {
    res.render("oberon.ejs");
});

app.post("/Umbriel", (req, res) => {
    res.render("umbriel.ejs");
});

app.post("/Titania", (req, res) => {
    res.render("titania.ejs");
});

app.post("/Triton", (req, res) => {
    res.render("triton.ejs");
});

app.post("/Aidoneus", (req, res) => {
    res.render("aidoneus.ejs");
});

app.post("/Sedna", (req, res) => {
    res.render("sedna.ejs");
});

app.post("/Orcus", (req, res) => {
    res.render("orcus.ejs");
});

app.post("/Ixion", (req, res) => {
    res.render("ixion.ejs");
});

app.post("/Quaoar", (req, res) => {
    res.render("quaoar.ejs");
});

app.post("/Haumea", (req, res) => {
    res.render("haumea.ejs");
});

app.post("/Makemake", (req, res) => {
    res.render("makemake.ejs");
});

app.post("/Eris", (req, res) => {
    res.render("eris.ejs");
});

app.get("/synopsis", (req, res) => {
    res.render("planets.ejs");
});


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});