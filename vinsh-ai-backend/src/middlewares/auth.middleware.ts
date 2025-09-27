// src/middlewares/auth.middleware.ts
import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { type IUser } from '../models/user.model';

// Extend the existing Express Request interface to include the user property
declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

export const protect = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const authHeader = req.headers.authorization;

  // 1. Check for the token in the Authorization header
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Not authorized, no token' });
    return;
  }

  const parts = authHeader.split(' ');
  const token = parts[1];
  if (!token) {
    res.status(401).json({ message: 'Not authorized, malformed token' });
    return;
  }
  const secretEnv = process.env.JWT_SECRET;
  if (!secretEnv) {
    res.status(500).json({ message: 'Server configuration error: JWT secret missing' });
    return;
  }
  const secret: jwt.Secret = secretEnv;

  try {
    // 2. Verify the token
    const decoded = jwt.verify(token, secret);
    if (typeof decoded !== 'object' || decoded === null || !('id' in decoded)) {
      res.status(401).json({ message: 'Not authorized, invalid token payload' });
      return;
    }
    const { id } = decoded as { id: string };

    // 3. Find the user by ID from the token payload and attach it to the request
    // We exclude the password from being attached
    req.user = await User.findById(id).select('-password');

    if (!req.user) {
      res.status(401).json({ message: 'User not found' });
      return;
    }

    // 4. Allow the request to proceed to the next function (the controller)
    return next();
  } catch {
    res.status(401).json({ message: 'Not authorized, token failed' });
    return;
  }
};
// 👈 Add this new admin middleware
export const admin = (req: Request, res: Response, next: NextFunction) => {
  // This middleware should run AFTER the 'protect' middleware,
  // so we will have access to req.user
  if (req.user && req.user.role === 'admin') {
    next(); // User is an admin, proceed to the next function (the controller)
  } else {
    res.status(403).json({ message: 'Access denied. Admin rights required.' });
  }
};