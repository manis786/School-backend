import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  rollNo: { type: String, required: true },
  className: { type: String, required: true }, // e.g., "Class 10"
  section: { type: String, required: true },   // e.g., "A", "B"
  guardianPhone: { type: String, required: true },
  admissionDate: { type: Date, default: Date.now }
});

const attendanceSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  date: { type: String, required: true }, // e.g., "2026-10-06"
  status: { type: String, enum: ['Present', 'Absent', 'Late'], required: true },
  createdAt: { type: Date, default: Date.now }
});

export const Student = mongoose.model('Student', studentSchema);
export const Attendance = mongoose.model('Attendance', attendanceSchema);