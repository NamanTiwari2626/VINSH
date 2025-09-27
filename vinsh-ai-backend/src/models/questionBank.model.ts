// src/models/questionBank.model.ts
import { Schema, model, Document } from 'mongoose';

export interface IQuestionBankQuestion extends Document {
  examName: string;
  subject: string;
  topic: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
  addedBy: Schema.Types.ObjectId;
}

const questionBankSchema = new Schema<IQuestionBankQuestion>({
  examName: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOptionIndex: { type: Number, required: true },
  explanation: { type: String },
  addedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, {
  timestamps: true,
});

const QuestionBankQuestion = model<IQuestionBankQuestion>('QuestionBankQuestion', questionBankSchema);
export default QuestionBankQuestion;