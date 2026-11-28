import mongoose from 'mongoose';

let isConnected = false;
let lastConnectionError = null;

export async function connectDB() {
  const uri = (process.env.MONGODB_URI || '').trim();

  if (!uri || uri.includes('<username>') || uri.includes('<password>') || uri.includes('<db_password>')) {
    lastConnectionError = 'MONGODB_URI is not configured in .env yet. Paste your MongoDB Atlas connection string into .env.';
    console.warn(`[MongoDB] ${lastConnectionError}`);
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    const conn = await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB_NAME || 'medical_ecosystem',
      serverSelectionTimeoutMS: 8000,
    });

    isConnected = true;
    lastConnectionError = null;
    console.log(`[MongoDB Atlas] Connected successfully!`);
    console.log(`  ➜ Host:     ${conn.connection.host}`);
    console.log(`  ➜ Database: ${conn.connection.name}`);
    return true;
  } catch (err) {
    isConnected = false;
    lastConnectionError = err.message;
    console.error(`[MongoDB Atlas] Connection failed: ${err.message}`);
    return false;
  }
}

export function getDBStatus() {
  const stateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  const readyState = mongoose.connection.readyState;
  return {
    connected: readyState === 1,
    state: stateMap[readyState] || 'unknown',
    host: mongoose.connection.host || null,
    dbName: mongoose.connection.name || process.env.MONGODB_DB_NAME || 'medical_ecosystem',
    error: readyState === 1 ? null : lastConnectionError,
  };
}

export function isDBReady() {
  return isConnected && mongoose.connection.readyState === 1;
}
