import { MongoClient } from 'mongodb';

const cache = globalThis;

export function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Missing MONGODB_URI environment variable');
  if (!cache.__pgMongoClient) {
    cache.__pgMongoClient = new MongoClient(uri);
  }
  return cache.__pgMongoClient;
}

export async function getDb() {
  const client = getClient();
  if (!cache.__pgMongoConnected) {
    cache.__pgMongoConnected = client.connect();
  }
  await cache.__pgMongoConnected;
  return client.db(process.env.MONGODB_DB || 'placegrid');
}
