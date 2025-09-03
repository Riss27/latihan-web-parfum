const sequelize = require("../config/database");
const Product = require("./Product");
const User = require("./User");
const { Order, OrderItem } = require("./Order");

// Define associations
User.hasMany(Order, { foreignKey: "user_id", as: "orders" });
Order.belongsTo(User, { foreignKey: "user_id", as: "user" });

Order.hasMany(OrderItem, { foreignKey: "order_id", as: "items" });
OrderItem.belongsTo(Order, { foreignKey: "order_id", as: "order" });

Product.hasMany(OrderItem, { foreignKey: "product_id", as: "orderItems" });
OrderItem.belongsTo(Product, { foreignKey: "product_id", as: "product" });

// Test database connection
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");

    // Sync models (buat tabel otomatis)
    await sequelize.sync({ force: false });
    console.log("✅ Database tables synchronized!");

    // Create admin user if not exists
    await createDefaultAdmin();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

// Create default admin user
const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({
      where: { role: "admin" },
    });

    if (!adminExists) {
      await User.create({
        name: "Admin",
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: "admin",
        phone: "08123456789",
        address: "Admin Address",
      });
      console.log("✅ Default admin created!");
    }
  } catch (error) {
    console.error("❌ Failed to create admin:", error.message);
  }
};

module.exports = {
  sequelize,
  Product,
  User,
  Order,
  OrderItem,
  connectDB,
};
