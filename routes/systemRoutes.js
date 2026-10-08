import express from 'express';
import { 
  checkSystemStatus, 
  initializeSystemSetup, 
  getDashboardStats, 
  getRoleModules, 
  updateRoleModules 
} from '../controllers/systemController.js';

const router = express.Router();

router.get('/status', checkSystemStatus);
router.post('/setup', initializeSystemSetup);
router.get('/stats', getDashboardStats);

router.get('/modules/:schoolId', getRoleModules);
router.put('/modules/:schoolId', updateRoleModules);

export default router;