import { Request, Response } from "express";
import { bookServices } from "./book.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const vehicleId = req.body.vehicle_id;
    const customerId = req.user?.id; 
    const startDate = req.body.rent_start_date;
    const endDate = req.body.rent_end_date;
    const customerEmail = req.user?.email;


    // 1️⃣ Validate required fields
    if (!vehicleId || !customerId || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // 2️⃣ Validate date logic
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start >= end) {
      return res.status(400).json({ success: false, message: "End date must be after start date" });
    }

    // 3️⃣ Call service to create booking
    const booking = await bookServices.bookService.createBookingService({
      vehicleId,
      customerId,
      customerEmail,
      startDate,
      endDate,
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getBookings = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id; 
    const role = req.user?.role;

    const bookings = await bookServices.getBookingsService(userId, role);

    res.status(200).json({ success: true, data: bookings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const updateBooking = async (req: Request, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const role = req.user?.role;
    const userId = req.user?.id;

    if (!bookingId) return res.status(400).json({ success: false, message: "Booking ID required" });

    const updatedBooking = await bookServices.updateBookingService(bookingId, userId, role);

    return res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: updatedBooking,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};



export const bookController = {
  createBooking,
  getBookings,
  updateBooking
};
