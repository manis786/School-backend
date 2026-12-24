import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  schoolId: { type: String, required: true, index: true },
  admissionNo: { type: String, default: '', trim: true },
  rollNo: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
  dateOfBirth: { type: Date },
  bloodGroup: { type: String, default: '', trim: true },
  category: { type: String, default: 'General', trim: true },
  house: { type: String, default: '', trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, default: '', trim: true },
  className: { type: String, required: true, trim: true },
  section: { type: String, required: true, trim: true },
  admissionDate: { type: Date, default: Date.now },
  previousSchool: { type: String, default: '', trim: true },
  fatherName: { type: String, default: '', trim: true },
  fatherPhone: { type: String, default: '', trim: true },
  fatherOccupation: { type: String, default: '', trim: true },
  motherName: { type: String, default: '', trim: true },
  guardianName: { type: String, default: '', trim: true },
  guardianRelation: { type: String, default: 'Father', trim: true },
  guardianPhone: { type: String, required: true, trim: true },
  emergencyContact: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  medicalNotes: { type: String, default: '', trim: true },
  status: { type: String, enum: ['Active', 'Disabled'], default: 'Active' },
  isDisabled: { type: Boolean, default: false },
  disableReason: { type: String, default: '', trim: true },
}, { timestamps: true });

const attendanceSchema = new mongoose.Schema({
  schoolId: { type: String, required: true, index: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  date: { type: String, required: true },
  status: { type: String, enum: ['Present', 'Absent', 'Late'], required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Student = mongoose.model('Student', studentSchema);
export const Attendance = mongoose.model('Attendance', attendanceSchema);