import dotenv from 'dotenv';
import serverless from 'serverless-http';
import app from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

dotenv.config();
let connected = false;

const ensureDb = async () => {
  if (!connected) {
    await connectDB();
    connected = true;
  }
};

export default async function handler(req, res) {
  await ensureDb();
  const proxy = serverless(app);
  return proxy(req, res);
}
