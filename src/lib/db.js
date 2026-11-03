import { MongoClient } from "mongodb";

export class ConfigError extends Error {}

const globalForMongo = globalThis;
globalForMongo._lkMongo ??= { promise: null, indexed: false };

/** Shared MongoDB connection (reused across hot reloads and requests). Server-only. */
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new ConfigError("MONGODB_URI is not set");
  const state = globalForMongo._lkMongo;
  if (!state.promise) {
    state.promise = new MongoClient(uri, { serverSelectionTimeoutMS: 6000 })
      .connect()
      .catch((err) => {
        state.promise = null; // allow retry on next request
        throw err;
      });
  }
  const client = await state.promise;
  const db = client.db(process.env.MONGODB_DB || "lemontakode");
  if (!state.indexed) {
    await Promise.all([
      db.collection("leads").createIndex({ enquiryId: 1 }, { unique: true }),
      db.collection("leads").createIndex({ createdAt: -1 }),
      db.collection("leads").createIndex({ status: 1, lastActivityAt: -1 }),
      db.collection("events").createIndex({ at: -1 }),
    ]);
    state.indexed = true;
  }
  return db;
}
