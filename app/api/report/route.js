import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const uri =
    process.env.MONGODB_URI ||
    "mongodb+srv://abhigoud198484:snapcode09@cluster0.hkwptbc.mongodb.net/";
  const dbName = process.env.MONGODB_DB || "inventory";

  const reportWaleBhiya = new MongoClient(uri);

  try {
    await reportWaleBhiya.connect();

    const db = reportWaleBhiya.db(dbName);
    const collection = db.collection("reports");

    const data = await request.json();

    await collection.insertOne(data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error inserting report:", error);
    return NextResponse.json({ success: false, error: error.message });
  } finally {
    await reportWaleBhiya.close();
  }
}
