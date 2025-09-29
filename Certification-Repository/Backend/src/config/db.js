import mongoose from 'mongoose';

export async function connectToDatabase() {
	const mongoUri = process.env.MONGODB_URI || process.env.ATLAS_URI || 'mongodb://127.0.0.1:27017/cert_repo';
	mongoose.set('strictQuery', true);

	try {
		await mongoose.connect(mongoUri, {
			bufferCommands: false,
		});
		console.log('Connected to MongoDB');
	} catch (error) {
		console.error('MongoDB connection error:', error);
		throw error;
	}
}



