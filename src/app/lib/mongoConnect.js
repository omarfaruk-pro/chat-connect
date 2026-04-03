import { MongoClient } from "mongodb";

export const client = new MongoClient(process.env.MONGO_URI);

let db;

export async function getDb() {
  if (!db) {
    await client.connect();
    db = client.db("chat_app");

    await db.collection("messages").createIndex({ conversationId: 1 });

    await db.collection("friend_requests").createIndex({ receiverId: 1 });

    await db.collection("conversations").createIndex({ members: 1 });
  }
  return db;
}