import { Student, Attendance } from '../models/model.student.js';

const escapeRegex = (value = '') => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const generateAdmissionNo = async (schoolId, admissionDate) => {
  const normalizedSchoolId = String(schoolId).trim().toUpperCase();
  const year = admissionDate
    ? new Date(admissionDate).getFullYear()
    : new Date().getFullYear();

  const prefix = `${normalizedSchoolId}-${year}-`;
  const lastStudent = await Student.findOne({
    schoolId: String(schoolId).trim(),
    admissionNo: { $regex: `^${escapeRegex(prefix)}` },
  })
    .sort({ admissionNo: -1 })
    .select('admissionNo');

  let nextSeq = 1;
  if (lastStudent?.admissionNo) {
    const parts = lastStudent.admissionNo.split('-');
    const lastNum = parseInt(parts[parts.length - 1], 10);
    if (!Number.isNaN(lastNum)) nextSeq = lastNum + 1;
  }

  return `${prefix}${String(nextSeq).padStart(4, '0')}`;
};

const buildStudentPayload = (body = {}, existingSchoolId = null) => {
  const rawSchoolId = body.schoolId ?? existingSchoolId;
  const isDisabled = body.isDisabled === true || body.status === 'Disabled';

  const payload = {
    ...(rawSchoolId ? { schoolId: String(rawSchoolId).trim() } : {}),
    admissionNo: body.admissionNo ?? '',
    rollNo: body.rollNo,
    name: body.name,
    gender: body.gender || 'Male',
    bloodGroup: body.bloodGroup ?? '',
    category: body.category || 'General',
    house: body.house ?? '',
    email: body.email,
    phone: body.phone ?? '',
    className: body.className,
    section: body.section,
    previousSchool: body.previousSchool ?? '',
    fatherName: body.fatherName ?? '',
    fatherPhone: body.fatherPhone ?? '',
    fatherOccupation: body.fatherOccupation ?? '',
    motherName: body.motherName ?? '',
    guardianName: body.guardianName ?? '',
    guardianRelation: body.guardianRelation || 'Father',
    guardianPhone: body.guardianPhone,
    emergencyContact: body.emergencyContact ?? '',
    address: body.address ?? '',
    city: body.city ?? '',
    medicalNotes: body.medicalNotes ?? '',
    status: isDisabled ? 'Disabled' : 'Active',
    isDisabled,
    disableReason: isDisabled ? (body.disableReason ?? '') : '',
  };

  if (body.dateOfBirth) payload.dateOfBirth = body.dateOfBirth;
  if (body.admissionDate) payload.admissionDate = body.admissionDate;

  return payload;
};

// 1. Register New Student
export const registerStudent = async (req, res) => {
  try {
    const { schoolId, name, email, rollNo, className, section, guardianPhone } = req.body;
    if (!schoolId || !name || !email || !rollNo || !className || !section || !guardianPhone) {
      return res.status(400).json({ message: 'Required student fields missing hain!' });
    }

    const admissionNo =
      req.body.admissionNo && String(req.body.admissionNo).trim()
        ? String(req.body.admissionNo).trim()
        : await generateAdmissionNo(schoolId, req.body.admissionDate);

    const student = new Student(buildStudentPayload({ ...req.body, admissionNo }));
    await student.save();
    res.status(201).json({ message: 'Student kamyabi se register ho gaya!', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Mark Daily Attendance
export const markAttendance = async (req, res) => {
  try {
    const { schoolId, studentId, date, status } = req.body;
    const normalizedSchoolId = String(schoolId).trim();

    let attendance = await Attendance.findOne({ schoolId: normalizedSchoolId, studentId, date });
    if (attendance) {
      attendance.status = status;
      await attendance.save();
      return res.status(200).json({ message: 'Attendance update ho gayi hai!', attendance });
    }

    attendance = new Attendance({
      schoolId: normalizedSchoolId,
      studentId,
      date,
      status,
    });

    await attendance.save();
    res.status(201).json({ message: 'Attendance mark ho gayi hai!', attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. GET all students for a school
export const getAllStudents = async (req, res) => {
  try {
    const { schoolId } = req.query;
    if (!schoolId) {
      return res.status(400).json({ message: 'schoolId query parameter zaroori hai!' });
    }

    const students = await Student.find({ schoolId: String(schoolId).trim() }).sort({ createdAt: -1 });
    res.status(200).json({ students });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. GET single student by ID
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student nahi mila!' });
    }
    res.status(200).json({ student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. UPDATE student fields
export const updateStudent = async (req, res) => {
  try {
    const existing = await Student.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Student nahi mila, update nahi ho saka!' });
    }

    const payload = buildStudentPayload({ ...existing.toObject(), ...req.body }, existing.schoolId);
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true }
    );

    res.status(200).json({ message: 'Student kamyabi se update ho gaya!', student: updatedStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Student nahi mila, delete nahi ho saka!' });
    }
    res.status(200).json({ message: 'Student kamyabi se delete ho gaya!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 7. BULK DELETE students
export const bulkDeleteStudents = async (req, res) => {
  try {
    const { ids, schoolId } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Kam az kam ek student ID bhejna zaroori hai.' });
    }

    const filter = { _id: { $in: ids } };
    if (schoolId) filter.schoolId = String(schoolId).trim();

    const result = await Student.deleteMany(filter);
    res.status(200).json({
      message: `${result.deletedCount} students delete ho gaye.`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 8. GET attendance by class/date
export const getAttendanceByClass = async (req, res) => {
  try {
    const { schoolId, className, date } = req.query;
    const query = {};
    if (schoolId) query.schoolId = String(schoolId).trim();
    if (date) query.date = date;

    if (className) {
      const studentFilter = { className };
      if (query.schoolId) studentFilter.schoolId = query.schoolId;
      const students = await Student.find(studentFilter).select('_id');
      query.studentId = { $in: students.map((s) => s._id) };
    }

    const records = await Attendance.find(query).populate('studentId', 'name rollNo className section');
    res.status(200).json({ records });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};