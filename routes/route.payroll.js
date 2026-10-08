import express from 'express';
import {
  addStaff,
  generatePayroll,
  payPayroll,
  getAllStaff,
  getPayrollByMonth
} from '../controllers/controller.payroll.js';

const router = express.Router();

// --- POST Routes (existing) ---
router.post('/staff', addStaff);
router.post('/generate', generatePayroll);
router.post('/pay', payPayroll);

// --- GET Routes (new) ---
router.get('/staff', getAllStaff);
router.get('/', getPayrollByMonth);

export default router;
