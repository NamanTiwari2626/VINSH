// src/api/counselling.routes.ts
import express from 'express';
import { protect } from '../middlewares/auth.middleware';
import { getCounsellingAdvice } from '../controllers/couselling.controller';

const router = express.Router();

router.post('/advice', protect, getCounsellingAdvice);

export default router;