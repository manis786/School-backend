import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema({
  schoolId: { type: String, required: true, unique: true },
  schoolName: { type: String, required: true },
  schoolEmail: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  currency: { type: String, default: 'PKR' },
  academicYear: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('School', schoolSchema);