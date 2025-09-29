import { validationResult } from 'express-validator';
import dayjs from 'dayjs';
import { Certification } from '../models/Certification.js';

export async function createCertification(req, res, next) {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

		const {
			certificationName,
			issuingOrganization,
			dateOfCompletion,
			expiryDate,
			certificateFileUrl,
			certificationType,
			category,
			subcategory,
			issuer,
			tags,
			links,
			visibility,
			contactsEnabled,
			comments,
		} = req.body;

		// Parse JSON fields safely
		let parsedTags = [];
		let parsedLinks = [];
		
		try {
			if (tags) parsedTags = JSON.parse(tags);
			if (links) parsedLinks = JSON.parse(links);
		} catch (parseError) {
			console.warn('Error parsing JSON fields:', parseError);
		}

		const doc = await Certification.create({
			certificationName,
			issuingOrganization,
			dateOfCompletion: dayjs(dateOfCompletion).toDate(),
			expiryDate: expiryDate ? dayjs(expiryDate).toDate() : undefined,
			certificateFileUrl,
			certificateFilePath: req.file ? `/uploads/${req.file.filename}` : undefined,
			certificationType,
			category,
			subcategory,
			issuer,
			tags: parsedTags,
			links: parsedLinks,
			visibility: visibility || 'public',
			contactsEnabled: contactsEnabled === 'true' || contactsEnabled === true,
			employeeId: req.user.employeeId,
			comments,
			submittedBy: req.user.id,
		});

		res.status(201).json({ certification: doc });
	} catch (err) {
		next(err);
	}
}

export async function listMyCertifications(req, res, next) {
	try {
		const { q, type, status, page = 1, limit = 12 } = req.query;
		const filters = { employeeId: req.user.employeeId };
		if (type) filters.certificationType = type;
		if (status) filters.status = status;
		if (q) Object.assign(filters, { $text: { $search: q } });
		const skip = (Number(page) - 1) * Number(limit);
		const [items, total] = await Promise.all([
			Certification.find(filters).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
			Certification.countDocuments(filters),
		]);
		res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
	} catch (err) {
		next(err);
	}
}

export async function getCertificationById(req, res, next) {
	try {
		const doc = await Certification.findOne({ _id: req.params.id, employeeId: req.user.employeeId });
		if (!doc) return res.status(404).json({ message: 'Not found' });
		res.json({ certification: doc });
	} catch (err) {
		next(err);
	}
}

export async function adminListAll(req, res, next) {
	try {
		const { q, type, status, page = 1, limit = 20 } = req.query;
		const filters = {};
		if (type) filters.certificationType = type;
		if (status) filters.status = status;
		if (q) Object.assign(filters, { $text: { $search: q } });
		const skip = (Number(page) - 1) * Number(limit);
		const [items, total] = await Promise.all([
			Certification.find(filters).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
			Certification.countDocuments(filters),
		]);
		res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
	} catch (err) {
		next(err);
	}
}

export async function adminUpdateStatus(req, res, next) {
	try {
		const { status } = req.body;
		if (!['approved', 'rejected', 'pending'].includes(status)) {
			return res.status(400).json({ message: 'Invalid status' });
		}
		const doc = await Certification.findByIdAndUpdate(
			req.params.id,
			{ status },
			{ new: true }
		);
		if (!doc) return res.status(404).json({ message: 'Not found' });
		res.json({ certification: doc });
	} catch (err) {
		next(err);
	}
}






