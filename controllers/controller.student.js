import { Student, Attendance } from '../models/model.student.js';

// 1. Register New Student
export const registerStudent = async (req, res) => {
  try {
    const { schoolId, name, email, rollNo, className, section, guardianPhone } = req.body;

    const student = new Student({
      schoolId,
      name,
      email,
      rollNo,
      className,
      section,
      guardianPhone
    });

    await student.save();
    res.status(201).json({ message: "Student kamyabi se register ho gaya!", student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Mark Daily Attendance
export const markAttendance = async (req, res) => {
  try {
    const { schoolId, studentId, date, status } = req.body;

    // Check if attendance already marked for this date
    let attendance = await Attendance.findOne({ studentId, date });
    if (attendance) {
      attendance.status = status;
      await attendance.save();
      return res.status(200).json({ message: "Attendance update ho gayi hai!", attendance });
    }

    attendance = new Attendance({
      schoolId,
      studentId,
      date,
      status
    });

    await attendance.save();
    res.status(201).json({ message: "Attendance mark ho gayi hai!", attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. GET all students for a school — GET /students?schoolId=xxx
export const getAllStudents = async (req, res) => {
  try {
    const { schoolId } = req.query;

    // schoolId query param zaroori hai
    if (!schoolId) {
      return res.status(400).json({ message: "schoolId query parameter zaroori hai!" });
    }

    const students = await Student.find({ schoolId });
    res.status(200).json({ students });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. GET single student by ID — GET /students/:id
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student nahi mila!" });
    }

    res.status(200).json({ student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. UPDATE student fields — PUT /students/:id
export const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student nahi mila, update nahi ho saka!" });
    }

    res.status(200).json({ message: "Student kamyabi se update ho gaya!", student: updatedStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. DELETE student — DELETE /students/:id
export const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Student nahi mila, delete nahi ho saka!" });
    }

    res.status(200).json({ message: "Student kamyabi se delete ho gaya!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 7. GET attendance by class/date — GET /students/attendance?schoolId=xxx&className=xxx&date=xxx
export const getAttendanceByClass = async (req, res) => {
  try {
    const { schoolId, className, date } = req.query;

    // Query object dynamically banao — sirf jo fields aayi hain woh include karo
    const query = {};
    if (schoolId) query.schoolId = schoolId;
    if (date) query.date = date;

    // Agar className filter chahiye toh pehle un students ka _id nikaalo
    if (className) {
      const students = await Student.find({ schoolId, className }).select('_id');
      const studentIds = students.map(s => s._id);
      query.studentId = { $in: studentIds };
    }

    const records = await Attendance.find(query).populate('studentId', 'name rollNo className section');
    res.status(200).json({ records });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
