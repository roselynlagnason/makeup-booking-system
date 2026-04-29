import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  async getAllBookings() {
    return this.prisma.booking.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async getUserBookings(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: { id: 'desc' },
    });
  }

  async createBooking(body: any) {
    const {
      userId,
      customerName,
      email,
      phone,
      service,
      price,
      duration,
      appointmentDate,
      appointmentTime,
      address,
      notes,
    } = body;

    if (
      !userId ||
      !customerName ||
      !email ||
      !phone ||
      !service ||
      !appointmentDate ||
      !appointmentTime
    ) {
      throw new BadRequestException('Please fill in all required fields');
    }

    const selectedDate = new Date(appointmentDate);

    return this.prisma.booking.create({
      data: {
        userId: Number(userId),
        customerName,
        email,
        phone,
        service,
        price,
        duration,
        appointmentDate: selectedDate,
        appointmentTime,
        address: address || null,
        notes: notes || null,
      },
    });
  }



  async updateBooking(id: number, body: any) {
  const booking = await this.prisma.booking.findUnique({
    where: { id },
  });

  if (!booking) {
    throw new NotFoundException('Booking not found');
  }

  const {
    customerName,
    email,
    phone,
    service,
    price,
    duration,
    appointmentDate,
    appointmentTime,
    address,
    notes,
  } = body;

  if (
    !customerName ||
    !email ||
    !phone ||
    !service ||
    !appointmentDate ||
    !appointmentTime
  ) {
    throw new BadRequestException('Please fill in all required fields');
  }

  const selectedDate = new Date(appointmentDate);

  return this.prisma.booking.update({
    where: { id },
    data: {
      customerName,
      email,
      phone,
      service,
      price,
      duration,
      appointmentDate: selectedDate,
      appointmentTime,
      address: address || null,
      notes: notes || null,
    },
  });
}



  async updateBookingStatus(id: number, status: BookingStatus) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status },
    });
  }

  async deleteBooking(id: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return this.prisma.booking.delete({
      where: { id },
    });
  }
}