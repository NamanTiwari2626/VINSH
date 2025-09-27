
process.on('unhandledRejection', (reason, promise) => {
  console.error('CRASH DETECTED! Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

process.on('uncaughtException', (err, origin) => {
  console.error('CRASH DETECTED! Caught exception:', err, 'Exception origin:', origin);
  process.exit(1);
});
  
// src/server.ts
import express, { type Application, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import authRoutes from './api/auth.routes';
import quizRoutes from './api/quiz.routes';
import http from 'http';
import { Server } from 'socket.io';
import { initializeSocket } from './socket';
import aiRoutes from './api/ai.routes';
import syllabusRoutes from './api/syllabus.routes';
import questionBankRoutes from './api/questionBank.routes';
import counsellingRoutes from './api/couselling.routes';

dotenv.config();

// Connect to the database
connectDB();

const app: Application = express();
const PORT = process.env.PORT || 8000;
// Create an HTTP server from the Express app
const server = http.createServer(app);

  // Create a new socket.io server and attach it to the HTTP server
  const io = new Server(server, {
      cors: {
        origin: "*", // In production, you should restrict this to your frontend's URL
        methods: ["GET", "POST"]
      }
    });

  // --- Initialize Socket.IO handlers ---
  initializeSocket(io);

  // --- Middlewares ---
  app.use(cors());
  app.use(express.json());
  app.use('/api/auth', authRoutes);
  app.use('/api/quiz', quizRoutes);
  app.use('/api/ai', aiRoutes);
  app.use('/api/syllabus', syllabusRoutes);
  app.use('/api/questionBank', questionBankRoutes);
  app.use('/api/counselling', counsellingRoutes);

  // --- A simple test route ---
  app.get('/', (_req: Request, res: Response) => {
    res.status(200).json({ message: 'Welcome to the Vinsh-AI API! ' });
  });

// --- Start the server ---
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});