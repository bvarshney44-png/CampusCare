require("dotenv").config();
const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/campuscare";

async function clearDatabase() {
  try {
    console.log("Connecting to MongoDB at:", MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB successfully.\n");

    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("Collections to clear:", collections.map(c => c.name));

    for (const col of collections) {
      const res = await mongoose.connection.db.collection(col.name).deleteMany({});
      console.log(`- Collection '${col.name}': removed ${res.deletedCount} documents.`);
    }

    console.log("\n================ Final Verification ================");
    for (const col of collections) {
      const count = await mongoose.connection.db.collection(col.name).countDocuments();
      console.log(`${col.name}: ${count} records remaining`);
    }
    console.log("All database data, accounts, and tickets have been completely removed!");
    console.log("====================================================");
  } catch (err) {
    console.error("Error clearing database:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

clearDatabase();
