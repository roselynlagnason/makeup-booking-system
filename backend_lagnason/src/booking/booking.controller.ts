import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { BookingService } from './booking.service';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get()
  getAllBookings() {
    return this.bookingService.getAllBookings();
  }

  @Get('user/:userId')
  getUserBookings(@Param('userId', ParseIntPipe) userId: number) {
    return this.bookingService.getUserBookings(userId);
  }

  @Post()
  createBooking(@Body() body: any) {
    return this.bookingService.createBooking(body);
  }

  @Patch(':id/status')
  updateBookingStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: BookingStatus },
  ) {
    return this.bookingService.updateBookingStatus(id, body.status);
  }

  @Delete(':id')
  deleteBooking(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.deleteBooking(id);
  }

  @Patch(':id')
    updateBooking(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any,
    ) {
    return this.bookingService.updateBooking(id, body);
    }
}