// src/models/quiz.model.ts
import { Schema, model, Document } from 'mongoose';

export interface IQuiz extends Document {
  title: string;
  subject: string;
  description: string;
  questions: Schema.Types.ObjectId[];
  createdBy: Schema.Types.ObjectId;
}

const quizSchema = new Schema<IQuiz>({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String },
  questions: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Question', // This creates a relationship to the Question model
    },
  ],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User', // Relationship to the User model
    required: true,
  },
}, {
  timestamps: true,
});

const Quiz = model<IQuiz>('Quiz', quizSchema);
export default Quiz;