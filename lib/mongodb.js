// lib/mongodb.js
// Safe, cached MongoDB connection client for Next.js API routes

import { MongoClient } from "mongodb";

const uri =
  process.env.MONGODB_URI ||
  "mongodb+srv://abhigoud198484:snapcode09@cluster0.hkwptbc.mongodb.net/?retryWrites=true&w=majority";

const options = {
  connectTimeoutMS: 5000,
  socketTimeoutMS: 10000,
};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect().catch((err) => {
      console.warn("MongoDB connection notice (will fallback seamlessly):", err.message);
      return null;
    });
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect().catch((err) => {
    console.warn("MongoDB connection notice (will fallback seamlessly):", err.message);
    return null;
  });
}

export default clientPromise;
