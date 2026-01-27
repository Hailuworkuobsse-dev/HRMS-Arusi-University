import prisma from '../../utils/database';
import { AppError } from '../../errors/AppError';

export class AttendanceService {
  async clockIn(employeeId: string, checkInTime: Date = new Date()) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await prisma.attendance.findFirst({
      where: {
        employeeId,
        date: today,
      },
    });

    if (existingAttendance?.checkIn) {
      throw new AppError('Already clocked in today', 400);
    }

    const attendance = await prisma.attendance.create({
      data: {
        employeeId,
        date: today,
        checkIn: checkInTime,
        status: 'PRESENT',
      },
    });

    return attendance;
  }

  async clockOut(employeeId: string, checkOutTime: Date = new Date()) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await prisma.attendance.findFirst({
      where: {
        employeeId,
        date: today,
      },
    });

    if (!attendance || !attendance.checkIn) {
      throw new AppError('Not clocked in today', 400);
    }

    if (attendance.checkOut) {
      throw new AppError('Already clocked out today', 400);
    }

    const totalHours = (checkOutTime.getTime() - attendance.checkIn.getTime()) / (1000 * 60 * 60);

    const updatedAttendance = await prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        checkOut: checkOutTime,
        totalHours,
      },
    });

    return updatedAttendance;
  }
}

export const attendanceService = new AttendanceService();
