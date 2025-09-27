// src/models/user.model.ts
import { Schema, model, Document } from 'mongoose';

// Interface to define the User document structure
export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Password is optional on the document type because we won't return it in API responses
  role: 'user' | 'admin';
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // No two users can have the same email
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    select: false, // This will prevent the password from being sent back in queries by default
  },
   // 👈 Add this new role field
   role: {
    type: String,
    enum: ['user', 'admin'], // The role can only be one of these two values
    default: 'user',        // New users will automatically be assigned the 'user' role
  },
},
{
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

const User = model<IUser>('User', userSchema);

export default User;