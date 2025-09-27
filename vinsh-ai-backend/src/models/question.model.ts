// src/models/question.model.ts
import { Schema, model, Document } from 'mongoose';

export interface IQuestion extends Document {
  questionText: string;
  options: string[];
  correctOptionIndex: number;
}

const questionSchema = new Schema<IQuestion>({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOptionIndex: { type: Number, required: true },
});

const Question = model<IQuestion>('Question', questionSchema);
export default Question;