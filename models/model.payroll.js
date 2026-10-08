import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, enum: ['Teacher', 'Admin', 'Staff', 'Accountant'], required: true },
  baseSalary: { type: Number, required: true },
  phone: { type: String },
  joinedDate: { type: Date, default: Date.now }
});

const payrollSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  staffId: { type: mongoose.Schema.Types.ObjectId, ref: 'Staff', required: true },
  month: { type: String, required: true }, // e.g., "October 2026"
  baseSalary: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 }, // Attendance-based deductions
  netSalary: { type: Number, required: true },
  status: { type: String, enum: ['Unpaid', 'Paid'], default: 'Unpaid' },
  paidAt: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export const Staff = mongoose.model('Staff', staffSchema);
export const Payroll = mongoose.model('Payroll', payrollSchema);