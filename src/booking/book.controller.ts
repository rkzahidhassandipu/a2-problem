import { Request, Response } from "express";
import { bookServices } from "./book.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const vehicleId = req.body.vehicleId || req.body.vehicle_id;
    const customerId = req.body.customerId || req.body.customer_id || req.user?.id;
    const startDate = req.body.startDate || req.body.start_date;
    const endDate = req.body.endDate || req.body.end_date;

    if (!vehicleId || !customerId || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const booking = await bookServices.createBookingService({ vehicleId, customerId, startDate, endDate });

    res.status(201).json({ success: true, data: booking });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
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
    const bookingId = parseInt(req.params.bookingId as string);
    const userId = req.user?.id;
    const role = req.user?.role;

    const updatedBooking = await bookServices.updateBookingService(bookingId, userId, role);

    res.status(200).json({ success: true, data: updatedBooking });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};


export const bookController = {
  createBooking,
  getBookings,
  updateBooking
};
