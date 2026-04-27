const prisma = require("./prisma");

async function main() {
  await prisma.produit.createMany({
    data: [
      {
        nom: "Naruto",
        prix: 29.99,
        description: "Figurine Naruto",
        stock: 10,
        image: "naruto.jpg"
      },
      {
        nom: "Luffy",
        prix: 34.99,
        description: "Figurine Luffy",
        stock: 8,
        image: "luffy.jpg"
      }
    ]
  });

  console.log("Produits ajoutés !");
}

main()
  .catch(console.error)
  .finally(() => process.exit());