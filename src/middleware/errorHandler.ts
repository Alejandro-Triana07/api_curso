import { NextFunction, Request, Response } from "express";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('[ERROR]', err && err.stack ? err.stack : err);
  const status = err?.status && Number.isInteger(err.status) ? err.status : 500;
  const message = err?.message ?? 'Internal Server Error';
  res.status(status).json({ error: message });
}
