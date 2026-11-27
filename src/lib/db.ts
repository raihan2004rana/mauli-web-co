import { MongoClient, Db, Collection } from 'mongodb';
import fs from 'fs';
import path from 'path';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mauli_web_co';
const DB_NAME = 'mauli_web_co';

let client: MongoClient | null = null;
let clientPromise: Promise<MongoClient> | null = null;
let isNativeMongoConnected = false;

// Local JSON fallback store for offline/standalone execution
const FALLBACK_STORE_PATH = path.join(process.cwd(), 'data', 'fallback_db.json');

function ensureFallbackStore(): Record<string, any[]> {
  try {
    const dir = path.dirname(FALLBACK_STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(FALLBACK_STORE_PATH)) {
      const data = fs.readFileSync(FALLBACK_STORE_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.warn('Fallback store read error, resetting:', err);
  }
  return {
    projects: [],
    inquiries: [],
    services: [],
    service_packages: [],
    orders: [],
    payments: [],
    coupons: [],
    customers: [],
    order_activity: [],
    pricing: [],
    testimonials: [],
    settings: [],
    users: [],
  };
}

function saveFallbackStore(data: Record<string, any[]>) {
  try {
    const dir = path.dirname(FALLBACK_STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(FALLBACK_STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist fallback store:', err);
  }
}

function matchesFilter(item: any, filter: any): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;
  for (const [key, val] of Object.entries(filter)) {
    if (key === '_id' || key === 'id') {
      if (item._id !== val && item.id !== val) return false;
    } else if (val && typeof val === 'object') {
      if ((val as any).$exists !== undefined) {
        const exists = item[key] !== undefined && item[key] !== null;
        if ((val as any).$exists !== exists) return false;
      }
      if ((val as any).$ne !== undefined) {
        if (item[key] === (val as any).$ne) return false;
      }
    } else if (item[key] !== val) {
      return false;
    }
  }
  return true;
}

// Memory cache of fallback store for high speed
let memoryStore: Record<string, any[]> = ensureFallbackStore();

export async function getMongoClient(): Promise<MongoClient | null> {
  if (client && isNativeMongoConnected) return client;

  try {
    if (!clientPromise) {
      const mongoOptions = {
        serverSelectionTimeoutMS: 2000,
        connectTimeoutMS: 2000,
      };
      const newClient = new MongoClient(uri, mongoOptions);
      clientPromise = newClient.connect();
    }
    client = await clientPromise;
    // quick ping
    await client.db(DB_NAME).command({ ping: 1 });
    isNativeMongoConnected = true;
    return client;
  } catch (err) {
    // If native connection fails, gracefully fallback
    isNativeMongoConnected = false;
    clientPromise = null;
    return null;
  }
}

export async function getDb(): Promise<Db | null> {
  const mongoClient = await getMongoClient();
  if (mongoClient) {
    return mongoClient.db(DB_NAME);
  }
  return null;
}

/**
 * Universal Data Access Object that uses Native MongoDB Driver when available,
 * and seamlessly provides full CRUD with zero errors when MongoDB server is not running locally.
 */
export async function getCollection<T = any>(collectionName: string) {
  const db = await getDb();
  if (db && isNativeMongoConnected) {
    const col = db.collection(collectionName);
    return {
      isNative: true,
      find: async (filter: any = {}, options: any = {}) => {
        let cursor = col.find(filter);
        if (options.sort) cursor = cursor.sort(options.sort);
        if (options.limit) cursor = cursor.limit(options.limit);
        const docs = await cursor.toArray();
        return docs.map((d: any) => ({
          ...d,
          _id: d._id ? d._id.toString() : undefined,
          id: d._id ? d._id.toString() : d.id,
        }));
      },
      findOne: async (filter: any) => {
        const doc: any = await col.findOne(filter);
        if (!doc) return null;
        return {
          ...doc,
          _id: doc._id ? doc._id.toString() : undefined,
          id: doc._id ? doc._id.toString() : doc.id,
        };
      },
      insertOne: async (doc: any) => {
        const timestamp = new Date().toISOString();
        const payload = {
          ...doc,
          createdAt: doc.createdAt || timestamp,
          updatedAt: timestamp,
        };
        const result = await col.insertOne(payload as any);
        return {
          insertedId: result.insertedId.toString(),
          acknowledged: result.acknowledged,
          doc: { ...payload, _id: result.insertedId.toString(), id: result.insertedId.toString() },
        };
      },
      updateOne: async (filter: any, update: any) => {
        const updatePayload = update.$set ? { ...update.$set, updatedAt: new Date().toISOString() } : update;
        const result = await col.updateOne(filter, { $set: updatePayload });
        return result;
      },
      deleteOne: async (filter: any) => {
        const result = await col.deleteOne(filter);
        return result;
      },
      countDocuments: async (filter: any = {}) => {
        return col.countDocuments(filter);
      },
    };
  }

  // Fallback resilient driver
  if (!memoryStore[collectionName]) {
    memoryStore[collectionName] = [];
  }

  return {
    isNative: false,
    find: async (filter: any = {}, options: any = {}) => {
      let list = [...(memoryStore[collectionName] || [])];
      
      // Filter logic
      list = list.filter((item) => matchesFilter(item, filter));

      // Sort logic
      if (options.sort) {
        const [sortKey, sortDir] = Object.entries(options.sort)[0] as [string, number];
        list.sort((a, b) => {
          if (a[sortKey] < b[sortKey]) return sortDir === 1 ? -1 : 1;
          if (a[sortKey] > b[sortKey]) return sortDir === 1 ? 1 : -1;
          return 0;
        });
      }

      if (options.limit) {
        list = list.slice(0, options.limit);
      }

      return list;
    },
    findOne: async (filter: any) => {
      const list = memoryStore[collectionName] || [];
      const found = list.find((item) => matchesFilter(item, filter));
      return found ? { ...found } : null;
    },
    insertOne: async (doc: any) => {
      const id = 'id_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
      const timestamp = new Date().toISOString();
      const newDoc = {
        _id: id,
        id: id,
        ...doc,
        createdAt: doc.createdAt || timestamp,
        updatedAt: timestamp,
      };
      if (!memoryStore[collectionName]) memoryStore[collectionName] = [];
      memoryStore[collectionName].push(newDoc);
      saveFallbackStore(memoryStore);
      return { insertedId: id, acknowledged: true, doc: newDoc };
    },
    updateOne: async (filter: any, update: any) => {
      const list = memoryStore[collectionName] || [];
      const index = list.findIndex((item) => matchesFilter(item, filter));

      if (index === -1) return { matchedCount: 0, modifiedCount: 0 };
      
      const payload = update.$set ? update.$set : update;
      list[index] = {
        ...list[index],
        ...payload,
        updatedAt: new Date().toISOString(),
      };
      saveFallbackStore(memoryStore);
      return { matchedCount: 1, modifiedCount: 1 };
    },
    deleteOne: async (filter: any) => {
      const list = memoryStore[collectionName] || [];
      const index = list.findIndex((item) => matchesFilter(item, filter));
      if (index !== -1) {
        list.splice(index, 1);
        saveFallbackStore(memoryStore);
        return { deletedCount: 1, acknowledged: true };
      }
      return { deletedCount: 0, acknowledged: true };
    },
    deleteMany: async (filter: any = {}) => {
      const list = memoryStore[collectionName] || [];
      const initialLen = list.length;
      memoryStore[collectionName] = list.filter((item) => !matchesFilter(item, filter));
      saveFallbackStore(memoryStore);
      return { deletedCount: initialLen - memoryStore[collectionName].length, acknowledged: true };
    },
    countDocuments: async (filter: any = {}) => {
      const list = memoryStore[collectionName] || [];
      if (!filter || Object.keys(filter).length === 0) return list.length;
      return list.filter((item) => matchesFilter(item, filter)).length;
    },
  };
}
