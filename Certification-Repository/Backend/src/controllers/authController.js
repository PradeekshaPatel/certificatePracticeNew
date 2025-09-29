import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

function generateToken(userId, role) {
	const payload = { userId, role };
	const secret = process.env.JWT_SECRET || 'dev_secret';
	const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
	return jwt.sign(payload, secret, { expiresIn });
}

export async function register(req, res, next) {
	try {
		const { name, email, password, employeeId, department, role } = req.body;
		if (!name || !email || !password || !employeeId) {
			return res.status(400).json({ message: 'Missing required fields' });
		}
		const existing = await User.findOne({ $or: [{ email }, { employeeId }] });
		if (existing) return res.status(409).json({ message: 'User already exists' });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, employeeId, department, role: role || 'employee', passwordHash });
		const token = generateToken(user._id.toString(), user.role);
		res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, employeeId: user.employeeId } });
	} catch (err) {
		next(err);
	}
}

export async function login(req, res, next) {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const ok = await user.comparePassword(password);
		if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
		const token = generateToken(user._id.toString(), user.role);
		res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, employeeId: user.employeeId } });
	} catch (err) {
		next(err);
	}
}

export async function me(req, res, next) {
	try {
		const user = await User.findById(req.user.id).select('-passwordHash');
		res.json({ user });
	} catch (err) {
		next(err);
	}
}






