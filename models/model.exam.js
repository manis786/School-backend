import mongoose from 'mongoose';

const examSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  title: { type: String, required: true }, // e.g., "Mid Term Exams 2026"
  className: { type: String, required: true },
  term: { type: String, required: true }, // e.g., "Term 1"
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }
});

const markSchema = new mongoose.Schema({
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  subjects: [
    {
      name: { type: String, required: true }, // e.g., "Mathematics"
      obtainedMarks: { type: Number, required: true },
      totalMarks: { type: Number, required: true }
    }
  ],
  percentage: { type: Number },
  grade: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const Exam = mongoose.model('Exam', examSchema);
export const Mark = mongoose.model('Mark', markSchema);