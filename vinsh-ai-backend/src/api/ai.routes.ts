// src/api/ai.routes.ts
import express from 'express';
import { handleAiChat } from '../controllers/ai.controller';
import { protect } from '../middlewares/auth.middleware';

const router = express.Router();

// We protect this route to ensure only logged-in users can use the AI
// This helps manage API costs and usage.
router.post('/chat', protect, handleAiChat);

export default router;