import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, isDBReady } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import prescriptionRoutes from './routes/prescriptionRoutes.js';
import labRoutes from './routes/labRoutes.js';
import pharmacyRoutes from './routes/pharmacyRoutes.js';
import hospitalRoutes from './routes/hospitalRoutes.js';
import vitalsRoutes from './routes/vitalsRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import bloodRoutes from './routes/bloodRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

dotenv.config();

let connectPromise = null;

export function createApp() {
  const app = express();

  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // Ensure MongoDB Atlas connection is warm in serverless environments (Netlify Functions)
  app.use(async (_req, _res, next) => {
    if (!isDBReady()) {
      if (!connectPromise) {
        connectPromise = connectDB().finally(() => {
          connectPromise = null;
        });
      }
      await connectPromise;
    }
    next();
  });

  // Mount all 14-collection CRUD routes on BOTH /api/* and /.netlify/functions/api/*
  const mountRoutes = (prefix) => {
    app.use(prefix, statsRoutes);
    app.use(`${prefix}/auth`, authRoutes);
    app.use(`${prefix}/users`, userRoutes);
    app.use(`${prefix}/appointments`, appointmentRoutes);
    app.use(`${prefix}/prescriptions`, prescriptionRoutes);
    app.use(`${prefix}/lab`, labRoutes);
    app.use(`${prefix}/pharmacy`, pharmacyRoutes);
    app.use(`${prefix}/hospital`, hospitalRoutes);
    app.use(`${prefix}/vitals`, vitalsRoutes);
    app.use(`${prefix}/notifications`, notificationRoutes);
    app.use(`${prefix}/blood-requests`, bloodRoutes);
    app.use(`${prefix}/documents`, documentRoutes);
  };

  mountRoutes('/api');
  mountRoutes('/.netlify/functions/api');

  app.get('/', (_req, res) => {
    res.json({
      project: 'Medical Ecosystem DBMS Backend API',
      stack: 'Node.js + Express + MongoDB Atlas (Mongoose)',
      collections: 14,
      health: '/api/health',
    });
  });

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ success: false, error: 'API route not found' });
  });

  app.use((err, _req, res, _next) => {
    console.error('[Express Server Error]:', err);
    res.status(err.status || 500).json({
      success: false,
      error: err.message || 'Internal Server Error',
    });
  });

  return app;
}

export default createApp;
