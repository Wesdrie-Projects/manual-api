import { type Request, type Response, type NextFunction } from 'express';

const routeLogger = function (req: Request, res: Response, next: NextFunction) {
  console.info(`[${new Date().toUTCString()}][ROUTE] ${req.method}`);
  console.info(`[${new Date().toUTCString()}][ROUTE] ${req.path}`);
  next();
};

export default routeLogger;
