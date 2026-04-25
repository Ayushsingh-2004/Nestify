const mongoose = require("mongoose");

async function test() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/nestify", {
      serverSelectionTimeoutMS: 5000
    });
    console.log("Connected");
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log("Collections:", collections.map(c => c.name));
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}
test();
