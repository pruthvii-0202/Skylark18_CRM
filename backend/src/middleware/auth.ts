import jwt from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies['JWT'];
  if (!token) return res.status(401).json({ error: 'unauthorized', message: 'authentication required' });
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'unauthorized', message: 'invalid token' });
    req.tenant_id = decoded.tenant_id;
    req.agent_id = decoded.agent_id;
    next();
  });
};