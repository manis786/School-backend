import express from 'express';
import { sendFeeReminders } from '../controllers/controller.reminder.js';

const router = express.Router();

router.post('/send-reminders', sendFeeReminders);

export default router;