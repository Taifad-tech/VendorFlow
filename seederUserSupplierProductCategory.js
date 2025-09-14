require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Category = require('./src/models/Category');
const Supplier = require('./src/models/Supplier');
const Product = require('./src/models/Product');



const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URI);
    console.log(" Connected to MongoDB");

    await User.deleteMany({});
    await Category.deleteMany({});
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    const admin = await User.create({
      email: process.env.ADMIN_EMAIL,
      passwordHash: await bcrypt.hash("admin123", 10),
      name: "Admin User",
      role: "admin",
      phone: "979493493",
      active: true
    });

    const vendor = await User.create({
      email: "vendor@example.com",
      passwordHash: await bcrypt.hash("vendor123", 10),
      name: "Demo Vendor",
      role: "vendor",
      phone: "97949331393",
      active: true
    });

    const categories = await Category.insertMany([
      { name: "Electronics", description: "Electronic devices", createdBy: vendor._id, vendorId: vendor._id },
      { name: "Groceries", description: "Daily grocery items", createdBy: vendor._id, vendorId: vendor._id },
      { name: "Clothing", description: "Fashion and clothing", createdBy: vendor._id, vendorId: vendor._id },
    ]);

    const suppliers = await Supplier.insertMany([
      { name: "Supplier One", phone: "1111111111", email: "s1@test.com", vendorId: vendor._id },
      { name: "Supplier Two", phone: "2222222222", email: "s2@test.com", vendorId: vendor._id },
      { name: "Supplier Three", phone: "3333333333", email: "s3@test.com", vendorId: vendor._id },
      { name: "Supplier Four", phone: "4444444444", email: "s4@test.com", vendorId: vendor._id },
      { name: "Supplier Five", phone: "5555555555", email: "s5@test.com", vendorId: vendor._id },
      { name: "Supplier Six", phone: "6666666666", email: "s6@test.com", vendorId: vendor._id },
    ]);

    const productsData = [];
    for (let i = 1; i <= 15; i++) {
      const category = categories[i % categories.length];
      productsData.push({
        sku: `SKU-${i}`,
        name: `Product ${i}`,
        description: `Description for product ${i}`,
        categoryId: category._id,
        vendorId: vendor._id,
        defaultSellPrice: 100 + i,
        defaultPurchasePrice: 80 + i,
        unit: "pcs",
        active: true,
      });
    }
    await Product.insertMany(productsData);

    console.log(" Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seed();
