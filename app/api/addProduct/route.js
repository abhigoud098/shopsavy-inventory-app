import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const uri =
    process.env.MONGODB_URI ||
    "mongodb+srv://abhigoud198484:snapcode09@cluster0.hkwptbc.mongodb.net/";
  const dbName = process.env.MONGODB_DB || "inventory";

  const client = new MongoClient(uri);

  try {
    const { number, name, price, stock } = await request.json();

    if (!number || !name || !price) {
      return NextResponse.json({
        success: false,
        error: "Missing number, name, or price",
      });
    }

    const rename = name.toLowerCase().trim();
    
    await client.connect();

    const db = client.db(dbName);
    const collection = db.collection(number);

    await collection.updateOne(
      {},
      { $set: { [`products.${rename}`]: { stock, price } } },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating order status:", error);
    return NextResponse.json({ success: false, error: error.message });
  } finally {
    await client.close();
  }
}
