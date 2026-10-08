import express from 'express';
import {
  registerStudent,
  markAttendance,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getAttendanceByClass
} from '../controllers/controller.student.js';

const router = express.Router();

// --- POST Routes (existing) ---
router.post('/register', registerStudent);
router.post('/attendance', markAttendance);

// --- GET Routes (new) ---
// NOTE: /attendance route LAZMI /:id se pehle register hona chahiye
// warna Express "attendance" ko ek :id samjh leta hai
router.get('/attendance', getAttendanceByClass);
router.get('/', getAllStudents);
router.get('/:id', getStudentById);

// --- PUT Route (new) ---
router.put('/:id', updateStudent);

// --- DELETE Route (new) ---
router.delete('/:id', deleteStudent);

export default router;
