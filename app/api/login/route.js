import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const uri =
    process.env.MONGODB_URI ||
    "mongodb+srv://abhigoud198484:snapcode09@cluster0.hkwptbc.mongodb.net/";
  const dbName = process.env.MONGODB_DB || "inventory";

  const loginWaleBhiya = new MongoClient(uri);

  try {
    await loginWaleBhiya.connect();

    const db = loginWaleBhiya.db(dbName);
    const collection = db.collection("users");

    const data = await request.json();
    const user = await collection.findOne(data);

    if (user){
      return NextResponse.json({ success: true, user });
    } else {
      return NextResponse.json({ success: false });
    }
  } catch (error) {
    console.error("Error parsing request:", error);
    return NextResponse.json({ success: false });
  }
}
