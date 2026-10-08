import express from 'express';
import {
  setFeeStructure,
  generateChallan,
  payChallan,
  getAllChallans,
  getFeeStructures,
  getChallansByStudent
} from '../controllers/controller.fee.js';

const router = express.Router();

// --- POST Routes (existing) ---
router.post('/structure', setFeeStructure);
router.post('/generate-challan', generateChallan);
router.post('/pay', payChallan);

// --- GET Routes (new) ---
// NOTE: /challans/student/:studentId route LAZMI /challans se pehle register hona chahiye
// taakay Express isko sub-path sahi se match kare
router.get('/structures', getFeeStructures);
router.get('/challans/student/:studentId', getChallansByStudent);
router.get('/challans', getAllChallans);

export default router;
