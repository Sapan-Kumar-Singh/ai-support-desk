import express from 'express';
import authRoutes from './auth.routes.js';
import caetgoryRoutes from './category.routes.js';
import tiketRoutes from './ticket.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/categories', caetgoryRoutes);
router.use('/tickets', tiketRoutes);
export default router;