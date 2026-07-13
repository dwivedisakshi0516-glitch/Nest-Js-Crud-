import { NextFunction, Request, Response } from 'express';
import { randomUUID } from 'crypto';

export class RequestIdMiddleware {
  static use(req: Request & { requestId?: string }, res: Response, next: NextFunction): void {
    const requestId = req.headers['x-request-id']?.toString() ?? randomUUID();
    req.requestId = requestId;
    res.setHeader('x-request-id', requestId);
    next();
  }
}
