
const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

const DB = "boltshop";
const COLLECTION = "bolts";

async function main() {
  try {
    await client.connect();

    const collection = client.db(DB).collection(COLLECTION);

    await collection.deleteMany({});

    const rows = [
      { name: "Raza", boxes: 2, money: 174 },
      { name: "Noor", boxes: 1, money: 87 },
      { name: "Bilal", boxes: 4, money: 348 }
    ];

    await collection.insertMany(rows);

    console.log("Morning book created successfully.");
    console.log("Morning money: 609");
  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

main();
