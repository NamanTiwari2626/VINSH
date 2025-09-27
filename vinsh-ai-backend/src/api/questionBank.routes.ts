// src/api/questionBank.routes.ts
import express from 'express';
import { protect, admin } from '../middlewares/auth.middleware';
import { addQuestion, getQuestions, updateQuestion, deleteQuestion } from '../controllers/questionBank.controller';

const router = express.Router();

router.route('/')
  .post(protect, admin, addQuestion) // Admins add questions
  .get(protect, getQuestions);       // Logged-in users can view and filter

router.route('/:id')
  .put(protect, admin, updateQuestion)
  .delete(protect, admin, deleteQuestion);

export default router;