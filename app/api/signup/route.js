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
    const data = await request.json();
    await client.connect();

    const db = client.db(dbName);
    const collection = db.collection("users");

    await collection.insertOne(data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error parsing request:", error);
    return NextResponse.json({ success: false });
  }
}
