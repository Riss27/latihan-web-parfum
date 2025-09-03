const { Product, connectDB } = require("./models");

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.destroy({ where: {} });

    // Insert sample data
    await Product.bulkCreate([
      {
        name: "Chanel No. 5",
        brand: "Chanel",
        price: 2500000,
        description: "Parfum klasik yang elegan dan mewah untuk wanita",
        category: "women",
        stock: 10,
        image_url: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300",
      },
      {
        name: "Dior Sauvage",
        brand: "Dior",
        price: 1800000,
        description: "Aroma maskulin yang segar dan kuat untuk pria",
        category: "men",
        stock: 15,
        image_url: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300",
      },
      {
        name: "Tom Ford Black Orchid",
        brand: "Tom Ford",
        price: 3200000,
        description: "Parfum unisex dengan aroma misterius dan elegan",
        category: "unisex",
        stock: 8,
        image_url: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=300",
      },
      {
        name: "YSL Black Opium",
        brand: "Yves Saint Laurent",
        price: 2200000,
        description: "Parfum wanita dengan aroma coffee dan vanilla",
        category: "women",
        stock: 12,
        image_url: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=300",
      },
    ]);

    console.log("✅ Sample data seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedData();
