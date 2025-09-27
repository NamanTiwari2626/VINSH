// src/models/message.model.ts
import { Schema, model, Document } from 'mongoose';

export interface IMessage extends Document {
  content: string;
  sender: Schema.Types.ObjectId;
  room: string; // e.g., 'JavaScript', 'CareerGuidance'
}

const messageSchema = new Schema<IMessage>({
  content: { type: String, required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  room: { type: String, required: true },
}, {
  timestamps: true,
});

const Message = model<IMessage>('Message', messageSchema);
export default Message;