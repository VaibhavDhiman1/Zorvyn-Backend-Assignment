require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({ email: "admin@finance.com" });

    if (existingAdmin) {
      console.log("Admin already exist");
      process.exit(0);
    }

    const admin = new User({
      name: "Admin User",
      email: "admin@finance.com",
      password: "Admin@12345",
      role: "admin",
      status: "active",
    });

    await admin.save();
    console.log("Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};

createAdmin();
