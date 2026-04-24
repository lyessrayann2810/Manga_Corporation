const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// GET tous les produits
router.get("/", async (req, res) => {
  try {
    const produits = await prisma.produit.findMany();
    res.json(produits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// GET produit par id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const produit = await prisma.produit.findUnique({
      where: { id }
    });

    if (!produit) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    res.json(produit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;