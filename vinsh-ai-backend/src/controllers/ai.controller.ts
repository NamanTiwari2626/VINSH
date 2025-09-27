// src/controllers/ai.controller.ts
import { type Request, type Response } from 'express';
import { getAiChatResponse } from '../services/ai.service';

export const handleAiChat = async (_req: Request, _res: Response): Promise<void> => {
  const { prompt } = _req.body;

  if (!prompt) {
    _res.status(400).json({ message: 'Prompt is required' });
    return;
  }

  try {
    const aiResponse = await getAiChatResponse(prompt);
    _res.status(200).json({ response: aiResponse });
  } catch (error) {
    _res.status(500).json({ message: 'Error processing your request' });
  }
};