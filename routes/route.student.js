import express from 'express';
import {
  registerStudent,
  markAttendance,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  bulkDeleteStudents,
  getAttendanceByClass
} from '../controllers/controller.student.js';

const router = express.Router();

// --- POST Routes ---
router.post('/register', registerStudent);
router.post('/attendance', markAttendance);
router.post('/bulk-delete', bulkDeleteStudents);

// --- GET Routes ---
// NOTE: /attendance LAZMI /:id se pehle rahay ga
router.get('/attendance', getAttendanceByClass);
router.get('/', getAllStudents);
router.get('/:id', getStudentById);

// --- PUT Route ---
router.put('/:id', updateStudent);

// --- DELETE Route ---
router.delete('/:id', deleteStudent);

export default router;