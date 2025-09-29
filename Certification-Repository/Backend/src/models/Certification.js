import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
	{
		certificationName: { type: String, required: true },
		issuingOrganization: { type: String, required: true },
		dateOfCompletion: { type: Date, required: true },
		expiryDate: { type: Date },
		certificateFileUrl: { type: String },
		certificateFilePath: { type: String },
		certificationType: { type: String, required: true },
		category: { type: String },
		subcategory: { type: String },
		issuer: { type: String },
		tags: [{ type: String }],
		links: [{ type: String }],
		visibility: { type: String, enum: ['public', 'internal'], default: 'public' },
		contactsEnabled: { type: Boolean, default: false },
		employeeId: { type: String, required: true, index: true },
		comments: { type: String },
		status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
		submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
	},
	{ timestamps: true }
);

certificationSchema.index({ certificationName: 'text', issuingOrganization: 'text', certificationType: 'text', comments: 'text' });

export const Certification = mongoose.model('Certification', certificationSchema);






