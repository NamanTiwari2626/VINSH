// src/api/syllabus.routes.ts
import express from 'express';
import { protect, admin } from '../middlewares/auth.middleware';
import { createSyllabus, getAllSyllabi, updateSyllabus, deleteSyllabus, generateDynamicSyllabus } from '../controllers/syllabus.controller';

const router = express.Router();

router.route('/')
  .post(protect, admin, createSyllabus)
  .get(getAllSyllabi);

router.route('/:id')
  .put(protect, admin, updateSyllabus)
  .delete(protect, admin, deleteSyllabus);

// POST /api/syllabi/:id/generate-plan - Generates a study plan
router.post('/:id/generate-plan', protect, generateDynamicSyllabus);

export default router;