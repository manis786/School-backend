import mongoose from 'mongoose';

const feeStructureSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  className: { type: String, required: true },
  tuitionFee: { type: Number, required: true },
  transportFee: { type: Number, default: 0 },
  labFee: { type: Number, default: 0 },
  libraryFee: { type: Number, default: 0 },
  annualCharges: { type: Number, default: 0 }
});

const challanSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  challanNo: { type: String, required: true, unique: true },
  month: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Paid', 'Overdue'], default: 'Pending' },
  qrCodeData: { type: String },
  // Naye fields payment tracking ke liye:
  paymentMethod: { type: String, enum: ['Cash', 'Bank Transfer', 'Online Gateway', 'JazzCash', 'EasyPaisa'], default: 'Online Gateway' },
  transactionId: { type: String },
  paidAt: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export const FeeStructure = mongoose.model('FeeStructure', feeStructureSchema);
export const Challan = mongoose.model('Challan', challanSchema);