import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { config } from '../config.ts';
import { HttpError } from '../errors.ts';
import { validate } from '../middleware/validate.ts';
import { User } from '../models/User.ts';

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(1).max(50),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(6).max(100),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string(),
});

authRouter.post('/register', validate({ body: registerSchema }), async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    throw new HttpError(409, 'EMAIL_TAKEN', 'Email is already taken');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
});

authRouter.post('/login', validate({ body: loginSchema }), async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'INVALID_LOGIN', 'Wrong email or password');
  }
  const token = jwt.sign({ userId: user.id, name: user.name }, config.jwtSecret, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});
