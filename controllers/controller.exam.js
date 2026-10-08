import { Exam, Mark } from '../models/model.exam.js';

// 1. Schedule New Exam
export const scheduleExam = async (req, res) => {
  try {
    const { schoolId, title, className, term, startDate, endDate } = req.body;

    const exam = new Exam({ schoolId, title, className, term, startDate, endDate });
    await exam.save();

    res.status(201).json({ message: "Exam kamyabi se schedule ho gaya!", exam });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Enter Subject Marks & Calculate Grade/Percentage
export const enterMarks = async (req, res) => {
  try {
    const { schoolId, examId, studentId, subjects } = req.body;

    let totalObtained = 0;
    let totalMax = 0;

    subjects.forEach(sub => {
      totalObtained += Number(sub.obtainedMarks);
      totalMax += Number(sub.totalMarks);
    });

    const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;
    
    // Simple Grade Calculation Logic
    let grade = 'F';
    if (percentage >= 80) grade = 'A+';
    else if (percentage >= 70) grade = 'A';
    else if (percentage >= 60) grade = 'B';
    else if (percentage >= 50) grade = 'C';
    else if (percentage >= 40) grade = 'D';

    let markRecord = await Mark.findOne({ examId, studentId });
    if (markRecord) {
      markRecord.subjects = subjects;
      markRecord.percentage = Number(percentage.toFixed(2));
      markRecord.grade = grade;
      await markRecord.save();
      return res.status(200).json({ message: "Marks update ho gaye hain!", markRecord });
    }

    markRecord = new Mark({
      schoolId,
      examId,
      studentId,
      subjects,
      percentage: Number(percentage.toFixed(2)),
      grade
    });

    await markRecord.save();
    res.status(201).json({ message: "Marks entry kamyabi se ho gayi!", markRecord });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};