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
    const { number, selectedProduct } = await request.json();

    if (!number || !selectedProduct) {
      return NextResponse.json({
        success: false,
        error: "Missing number, name",
      });
    }

    await client.connect();

    const db = client.db(dbName);
    const collection = db.collection(number);

    await collection.updateOne(
      {}, // only one document per collection
      { $unset: { [`products.${selectedProduct}`]: "" } },
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating order status:", error);
    return NextResponse.json({ success: false, error: error.message });
  } finally {
    await client.close();
  }
}
