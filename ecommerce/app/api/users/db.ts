
import { Db, MongoClient, ServerApiVersion } from 'mongodb';

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function ConnectToDB() {

    if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

    const uri = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@cluster0.zuyvwlx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


    await client.connect();
    cachedClient = client;
    cachedDb = client.db('ecommerce-nextjs');
    return { client, db: client.db('ecommerce-nextjs') }
    
}
