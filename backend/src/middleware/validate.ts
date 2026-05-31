import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      // express-validator v7: field path is in e.path, not e.type
      errors: errors.array().map((e) => ({ field: ('path' in e ? e.path : e.type), message: e.msg })),
    });
    return;
  }
  next();
};
