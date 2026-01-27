import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { attendanceService } from '../../services/attendance/attendance.service';
import { sendSuccess } from '../../utils/response';

export class AttendanceController {
  clockIn = asyncHandler(async (req: Request, res: Response) => {
    const employeeId = req.user!.id;
    const attendance = await attendanceService.clockIn(employeeId);
    sendSuccess(res, attendance, 'Clocked in successfully', 201);
  });

  clockOut = asyncHandler(async (req: Request, res: Response) => {
    const employeeId = req.user!.id;
    const attendance = await attendanceService.clockOut(employeeId);
    sendSuccess(res, attendance, 'Clocked out successfully');
  });

  getMyAttendance = asyncHandler(async (req: Request, res: Response) => {
    // This will be implemented in a later step
    sendSuccess(res, []);
  });
}

export const attendanceController = new AttendanceController();
