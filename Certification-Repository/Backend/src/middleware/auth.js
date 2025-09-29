import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function authenticate(req, res, next) {
	const authHeader = req.headers.authorization || '';
	const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;
	if (!token) return res.status(401).json({ message: 'Unauthorized' });
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
		const user = await User.findById(payload.userId).lean();
		if (!user) return res.status(401).json({ message: 'Invalid token' });
		req.user = { id: user._id.toString(), role: user.role, employeeId: user.employeeId };
		next();
	} catch (err) {
		return res.status(401).json({ message: 'Invalid token' });
	}
}

export function authorizeAdmin(req, res, next) {
	if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
	next();
}






