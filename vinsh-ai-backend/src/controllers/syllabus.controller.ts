// src/controllers/syllabus.controller.ts
import { type Request, type Response } from 'express';
import Syllabus from '../models/syllabus.model';
import { getAiChatResponse } from '../services/ai.service'; 

// Create a new syllabus entry
export const createSyllabus = async (req: Request, res: Response): Promise<void> => {
  try {
    const syllabus = await Syllabus.create({ ...req.body, createdBy: req.user?._id });
    res.status(201).json(syllabus);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all syllabus entries
export const getAllSyllabi = async (_req: Request, res: Response): Promise<void> => {
  try {
    const syllabi = await Syllabus.find().populate('createdBy', 'name');
    res.status(200).json(syllabi);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a syllabus entry
export const updateSyllabus = async (req: Request, res: Response): Promise<void> => {
    try {
        const syllabus = await Syllabus.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!syllabus) {
          res.status(404).json({ message: 'Syllabus not found' });
          return;
        }
        res.status(200).json(syllabus);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete a syllabus entry
export const deleteSyllabus = async (req: Request, res: Response): Promise<void> => {
    try {
        const syllabus = await Syllabus.findByIdAndDelete(req.params.id);
        if (!syllabus) {
          res.status(404).json({ message: 'Syllabus not found' });
          return;
        }
        res.status(200).json({ message: 'Syllabus deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// --- GENERATE DYNAMIC SYLLABUS ---
export const generateDynamicSyllabus = async (req: Request, res: Response): Promise<void> => {
  const { timeFrame } = req.body;
  const syllabusId = req.params.id;

  if (!timeFrame) {
    res.status(400).json({ message: 'timeFrame is required.' });
    return;
  }

  try {
    // 1. Fetch the base syllabus from the database
    const syllabus = await Syllabus.findById(syllabusId);
    if (!syllabus) {
      res.status(404).json({ message: 'Syllabus not found' });
      return;
    }

    // 2. Engineer the prompt for the AI
    const prompt = `
      You are an expert academic planner for competitive exams in India. Your task is to create a structured study plan.

      Here is the information:
      - Exam: "${syllabus.examName}"
      - Subject: "${syllabus.subject}"
      - Total Time Available: "${timeFrame}"
      - Core Topics to Cover: ${syllabus.topics.join(', ')}

      Based on this information, generate a detailed, week-by-week study schedule. The plan should logically group related topics and allocate a reasonable amount of time to each one. Ensure the entire syllabus is covered within the given timeframe.

      Format the response in clear, easy-to-follow markdown format, using headings for each week and bullet points for the topics within that week.
    `;

    // 3. Get the plan from the AI service
    const aiPlan = await getAiChatResponse(prompt);

    // 4. Send the generated plan to the user
    res.status(200).json({ plan: aiPlan });
    return;

  } catch (error) {
    res.status(500).json({ message: 'Server error while generating plan' });
    return;
  }
};
