// src/controllers/counselling.controller.ts
import { type Request, type Response } from 'express';
import { getAiChatResponse } from '../services/ai.service';

export const getCounsellingAdvice = async (req: Request, res: Response): Promise<void> => {
  const { strengths, interests, careerGoal, weakSubjects } = req.body;

  if (!strengths || !interests || !careerGoal) {
    res.status(400).json({ message: 'Strengths, interests, and career goal are required fields.' });
    return;
  }

  // --- This is Prompt Engineering ---
  // We create a detailed prompt to guide the AI's response.
  const prompt = `
    You are an expert career counsellor for students in India. A student has provided the following information about themselves:
    - Strengths: "${strengths}"
    - Academic Interests: "${interests}"
    - Weaker Subjects: "${weakSubjects || 'Not specified'}"
    - Stated Career Goal: "${careerGoal}"

    Based ONLY on this information, recommend the top 3 competitive entrance exams in India they should prepare for. For each recommendation, provide the following in a structured format:
    1.  **Exam Name:** The full name of the exam.
    2.  **Description:** A brief, 2-sentence description of what the exam is for and what opportunities it opens up.
    3.  **Key Subjects:** The main subjects the student needs to focus on for that specific exam.

    Format the entire response clearly so it can be displayed directly to the student.
  `;

  try {
    const aiResponse = await getAiChatResponse(prompt);
    res.status(200).json({ advice: aiResponse });
  } catch (error) {
    res.status(500).json({ message: 'Error getting advice from AI service' });
  }
};