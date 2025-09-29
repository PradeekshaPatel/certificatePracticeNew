import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { login, register, me } from '../controllers/authController.js';

const router = Router();

router.post(
	'/register',
	[
		body('name').notEmpty(),
		body('email').isEmail(),
		body('password').isLength({ min: 6 }),
		body('employeeId').notEmpty(),
	],
	register
);

router.post('/login', [body('email').isEmail(), body('password').notEmpty()], login);

router.get('/me', authenticate, me);

export default router;






