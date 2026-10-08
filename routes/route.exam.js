import express from 'express';
import { scheduleExam, enterMarks } from '../controllers/controller.exam.js';

const router = express.Router();

router.post('/schedule', scheduleExam);
router.post('/marks', enterMarks);

export default router;