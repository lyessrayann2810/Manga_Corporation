const express = require("express");
const cors = require("cors");
const produitRoutes = require("./routes/produit.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API OK" });
});

app.use("/produits", produitRoutes);

module.exports = app;