"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookController = void 0;
const book_service_1 = require("./book.service");
const createBooking = async (req, res) => {
    try {
        const vehicleId = req.body.vehicleId || req.body.vehicle_id;
        const customerId = req.body.customerId || req.body.customer_id || req.user?.id;
        const startDate = req.body.startDate || req.body.start_date;
        const endDate = req.body.endDate || req.body.end_date;
        if (!vehicleId || !customerId || !startDate || !endDate) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }
        const booking = await book_service_1.bookServices.createBookingService({ vehicleId, customerId, startDate, endDate });
        res.status(201).json({ success: true, data: booking });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
const getBookings = async (req, res) => {
    try {
        const userId = req.user?.id;
        const role = req.user?.role;
        const bookings = await book_service_1.bookServices.getBookingsService(userId, role);
        res.status(200).json({ success: true, data: bookings });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
const updateBooking = async (req, res) => {
    try {
        const bookingId = parseInt(req.params.bookingId);
        const userId = req.user?.id;
        const role = req.user?.role;
        const updatedBooking = await book_service_1.bookServices.updateBookingService(bookingId, userId, role);
        res.status(200).json({ success: true, data: updatedBooking });
    }
    catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
exports.bookController = {
    createBooking,
    getBookings,
    updateBooking
};
