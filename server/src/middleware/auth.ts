import { Request, Response, NextFunction } from 'express';
import { auth } from '../config/firebase';
import { User } from '../models/User';

export interface AuthRequest extends Request {
  user?: {
    uid: string;
    email: string;
    role: 'user' | 'admin';
    dbUser?: any;
  };
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split('Bearer ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No authentication token provided',
      });
    }

    // Verify Firebase token
    const decodedToken = await auth.verifyIdToken(token);
    
    // Find user in database
    const dbUser = await User.findOne({ firebaseUid: decodedToken.uid });
    
    if (!dbUser) {
      return res.status(401).json({
        success: false,
        error: 'User not found in database',
      });
    }

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || dbUser.email,
      role: dbUser.role,
      dbUser,
    };

    next();
  } catch (error) {
    console.error('[v0] Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired token',
    });
  }
};

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Admin access required',
    });
  }

  next();
};
