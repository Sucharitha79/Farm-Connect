import cors from 'cors';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import adminRoutes from './routes/adminRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import authRoutes from './routes/authRoutes.js';
import bidRoutes from './routes/bidRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import jobsRoutes from './routes/jobsRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import produceRoutes from './routes/produceRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import bookingRoutes from './routes/bookingRoutes.js';
import equipmentRoutes from './routes/equipmentRoutes.js';
import workerRoutes from './routes/workerRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';

const app = express();
const uploadDirectory = resolve(dirname(fileURLToPath(import.meta.url)), 'uploads');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://farm-connect-inky-omega.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadDirectory, { dotfiles: 'deny', index: false }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/produce', produceRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
