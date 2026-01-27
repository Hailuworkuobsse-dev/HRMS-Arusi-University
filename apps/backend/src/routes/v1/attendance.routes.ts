import { Router } from 'express';
import { attendanceController } from '../../controllers/attendance.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { authorizePermission } from '../../middleware/authorize.middleware';

const router = Router();

router.use(authenticate);

router.post(
  '/clock-in',
  authorizePermission('attendance:create:own'),
  attendanceController.clockIn
);

router.post(
  '/clock-out',
  authorizePermission('attendance:create:own'),
  attendanceController.clockOut
);

router.get(
  '/my-attendance',
  authorizePermission('attendance:read:own'),
  attendanceController.getMyAttendance
);

export default router;
