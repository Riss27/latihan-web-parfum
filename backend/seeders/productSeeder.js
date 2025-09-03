const { Product } = require("../models");

const seedProducts = async () => {
  try {
    await Product.bulkCreate([
      {
        name: "Chanel No. 5",
        brand: "Chanel",
        price: 2500000,
        description: "Parfum klasik yang elegan dan mewah",
        category: "women",
        stock: 10,
        image_url: "https://example.com/chanel5.jpg",
      },
      {
        name: "Dior Sauvage",
        brand: "Dior",
        price: 1800000,
        description: "Aroma maskulin yang segar dan kuat",
        category: "men",
        stock: 15,
        image_url: "https://example.com/sauvage.jpg",
      },
      {
        name: "Tom Ford Black Orchid",
        brand: "Tom Ford",
        price: 3200000,
        description: "Parfum unisex dengan aroma misterius",
        category: "unisex",
        stock: 8,
        image_url: "https://example.com/blackorchid.jpg",
      },
    ]);
    console.log("✅ Sample products seeded!");
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
  }
};

module.exports = seedProducts;
