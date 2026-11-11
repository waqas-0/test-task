import express from 'express';
import { createOffer, getOffers } from '../controllers/offerController.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const router = express.Router();

// POST /api/offers - Create a new offer
router.post('/offers', createOffer);

// GET /api/offers - Get all active offers
router.get('/offers', getOffers);

export default router;
