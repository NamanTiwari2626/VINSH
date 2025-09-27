// src/controllers/quiz.controller.ts
import { type Request, type Response } from 'express';
import Quiz from '../models/quiz.model';
import type { IQuestion } from '../models/question.model';

// POST /api/quizzes - Creates a new quiz
export const createQuiz = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, subject, description, questions } = req.body as {
      title?: string;
      subject?: string;
      description?: string;
      questions?: string[];
    };

    if (!title || !subject) {
      res.status(400).json({ message: 'Title and subject are required' });
      return;
    }

    const createdBy = req.user?._id;
    if (!createdBy) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const quiz = await Quiz.create({
      title,
      subject,
      description,
      questions,
      createdBy,
    });

    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create quiz' });
  }
};
// --- GET ALL QUIZZES ---
export const getAllQuizzes = async (_req: Request, res: Response): Promise<void> => {
    try {
      // Find all quizzes, but only select a few fields for the list view
      // Also, populate the 'createdBy' field to show the author's name
      const quizzes = await Quiz.find({})
        .select('title subject description createdBy')
        .populate('createdBy', 'name'); // Populates with user's name only
  
      res.status(200).json(quizzes);
    } catch (error) {
      res.status(500).json({ message: 'Server error while fetching quizzes' });
    }
  };
  
// --- GET A SINGLE QUIZ BY ID ---
export const getQuizById = async (req: Request, res: Response): Promise<void> => {
    try {
      // Find the quiz by its ID from the URL parameters
      const quiz = await Quiz.findById(req.params.id)
        // .populate() is the magic that replaces the question IDs with the actual question documents
        .populate('questions'); 
  
      if (!quiz) {
        res.status(404).json({ message: 'Quiz not found' });
        return;
      }
  
      res.status(200).json(quiz);
    } catch (error) {
      res.status(500).json({ message: 'Server error while fetching quiz' });
    }
  };

// --- SUBMIT A QUIZ ---
export const submitQuiz = async (req: Request, res: Response): Promise<void> => {
    const quizId = req.params.id;
    const userAnswers: Array<{ questionId: string; selectedOptionIndex: number }> = req.body.answers;
  
    if (!userAnswers || !Array.isArray(userAnswers)) {
      res.status(400).json({ message: 'Answers payload is missing or invalid' });
      return;
    }
  
    try {
      // 1. Fetch the quiz and populate its questions to get the correct answers
      const quiz = await Quiz.findById(quizId).populate< { questions: IQuestion[] }>('questions');
  
      if (!quiz) {
        res.status(404).json({ message: 'Quiz not found' });
        return;
      }
  
      // For efficient lookup, create a map of correct answers
      const correctAnswersMap = new Map<string, number>();
      const populatedQuestions = quiz.questions as unknown as IQuestion[];
      populatedQuestions.forEach((question) => {
        // _id exists on Document; convert to string key (cast to any to bypass Mongoose _id typing as unknown)
        correctAnswersMap.set(String((question as any)._id), question.correctOptionIndex);
      });
  
      let score = 0;
      const results = [];
  
      // 2. Evaluate the user's answers
      for (const userAnswer of userAnswers) {
        const { questionId, selectedOptionIndex } = userAnswer;
        const isCorrect = correctAnswersMap.get(questionId) === selectedOptionIndex;
  
        if (isCorrect) {
          score++;
        }
        results.push({
          questionId,
          selectedOptionIndex,
          correctOptionIndex: correctAnswersMap.get(questionId),
          isCorrect,
        });
      }
  
      const totalQuestions = quiz.questions.length;
  
      // 3. Send back the score and detailed results
      res.status(200).json({
        message: 'Quiz submitted successfully!',
        score,
        totalQuestions,
        results,
      });
      return;
  
    } catch (error) {
      res.status(500).json({ message: 'Server error while submitting quiz' });
    }
  };