// src/api/quiz.routes.ts
import express from 'express';
import { createQuiz, getAllQuizzes, getQuizById, submitQuiz } from '../controllers/quiz.controller';
import { protect } from '../middlewares/auth.middleware';

const router = express.Router();

// POST /api/quizzes - Creates a new quiz
router.post('/', protect, createQuiz);
router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/:id/submit', protect, submitQuiz);

export default router;