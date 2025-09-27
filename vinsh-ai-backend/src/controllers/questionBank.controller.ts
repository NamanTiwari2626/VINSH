// src/controllers/questionBank.controller.ts
import { type Request, type Response } from 'express';
import QuestionBankQuestion from '../models/questionBank.model';

// Add a new question to the bank (Admin only)
export const addQuestion = async (req: Request, res: Response): Promise<void> => {
  try {
    const question = await QuestionBankQuestion.create({ ...req.body, addedBy: req.user?._id });
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get questions, with filtering (Logged-in users)
export const getQuestions = async (req: Request, res: Response): Promise<void> => {
  try {
    const { examName, subject, topic } = req.query;
    const filter: any = {};

    if (examName) filter.examName = examName;
    if (subject) filter.subject = subject;
    if (topic) filter.topic = topic;

    const questions = await QuestionBankQuestion.find(filter).populate('addedBy', 'name');
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a question (Admin only)
export const updateQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
        const question = await QuestionBankQuestion.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!question) {
          res.status(404).json({ message: 'Question not found' });
          return;
        }
        res.status(200).json(question);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete a question (Admin only)
export const deleteQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
        const question = await QuestionBankQuestion.findByIdAndDelete(req.params.id);
        if (!question) {
          res.status(404).json({ message: 'Question not found' });
          return;
        }
        res.status(200).json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};