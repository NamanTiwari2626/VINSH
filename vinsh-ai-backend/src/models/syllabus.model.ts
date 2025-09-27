// src/models/syllabus.model.ts
import { Schema, model, Document } from 'mongoose';

export interface ISyllabus extends Document {
  examName: string;
  subject: string;
  topics: string[];
  createdBy: Schema.Types.ObjectId;
}

const syllabusSchema = new Schema<ISyllabus>({
  examName: { type: String, required: true },
  subject: { type: String, required: true },
  topics: [{ type: String, required: true }],
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, {
  timestamps: true,
});

const Syllabus = model<ISyllabus>('Syllabus', syllabusSchema);
export default Syllabus;