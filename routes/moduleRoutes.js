import express from 'express';
import { getSchoolModules, updateSchoolModules } from '../controllers/moduleController.js';

const router = express.Router();

router.get('/:schoolId', getSchoolModules);
router.put('/:schoolId', updateSchoolModules);

export default router;