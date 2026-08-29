import { MongoClient, Db, Collection } from "mongodb";
import { Enquiry } from "@/lib/cms/cmsTypes";

const uri = process.env.MONGODB_URI || process.env.MONGODB_URL || "";
const dbName = process.env.MONGODB_DB || "nextpowersystem";

let client: MongoClient | null = null;
let clientPromise: Promise<MongoClient> | null = null;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (uri) {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    client = new MongoClient(uri);
    clientPromise = client.connect();
  }
}

export async function getMongoDb(): Promise<Db | null> {
  if (!clientPromise) {
    return null;
  }
  try {
    const mongoClient = await clientPromise;
    return mongoClient.db(dbName);
  } catch (error) {
    console.error("[MongoDB] Failed to connect to MongoDB Atlas:", error);
    return null;
  }
}

export async function getEnquiriesCollection(): Promise<Collection<Enquiry> | null> {
  const db = await getMongoDb();
  if (!db) return null;
  return db.collection<Enquiry>("enquiries");
}
