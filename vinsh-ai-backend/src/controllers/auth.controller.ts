// src/controllers/auth.controller.ts
import { type Request, type Response } from 'express';
import User from '../models/user.model'; // Adjusted import for IUser
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { name, email, password } = req.body;

  try {
    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: 'User with this email already exists' });
      return;
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      // Exclude password from the response object
      const userResponse = {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      };
      res.status(201).json(userResponse);
      return;
    } else {
      res.status(400).json({ message: 'Invalid user data' });
      return;
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
    return;
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    // 1. Find the user by email
    const user = await User.findOne({ email }).select('+password');
    
    // 2. Check if user exists and if the password is correct
    if (!user || !(await bcrypt.compare(password, user.password!))) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    // 3. If credentials are correct, generate a JWT
    const token = jwt.sign(
      { id: user._id }, // Payload
      process.env.JWT_SECRET!, // Secret key
      { expiresIn: '1d' } // Expiration
    );
    
    // 4. Send the response
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: token,
    });
    return;

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
    return;
  }
};

export const getMe = (req: Request, res: Response) => {
    // The user object is attached to the request by the protect middleware
    if (req.user) {
      res.status(200).json(req.user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  };