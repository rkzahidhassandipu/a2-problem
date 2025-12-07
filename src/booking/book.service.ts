import { pool } from "../config/db";


interface BookingPayload {
  vehicleId: number;
  customerId: number;
  startDate: string;
  endDate: string;
}

const createBookingService = async (payload: BookingPayload) => {
  const { vehicleId, customerId, startDate, endDate } = payload;

  const vehicleRes = await pool.query("SELECT * FROM vehicles WHERE id = $1", [vehicleId]);
  const vehicle = vehicleRes.rows[0];
  if (!vehicle) throw new Error("Vehicle not found");
  if (vehicle.status === "booked") throw new Error("Vehicle already booked");

  const start = new Date(startDate);
  const end = new Date(endDate);
  const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const totalPrice = duration * vehicle.daily_rate;

  const bookingRes = await pool.query(
    `INSERT INTO bookings 
     (vehicle_id, customer_id, rent_start_date, rent_end_date, total_price, status)
     VALUES ($1, $2, $3, $4, $5, 'active') RETURNING *`,
    [vehicleId, customerId, startDate, endDate, totalPrice]
  );
  const booking = bookingRes.rows[0];

  await pool.query("UPDATE vehicles SET status='booked' WHERE id=$1", [vehicleId]);

  return booking;
};



const getBookingsService = async (userId: number, role: string) => {
  let bookings;

  if (role === "admin") {
    const res = await pool.query(
      `SELECT b.id, b.start_date, b.end_date, b.total_price, b.status,
              v.name as vehicle_name, v.daily_rate,
              c.name as customer_name, c.email as customer_email
       FROM bookings b
       JOIN vehicles v ON b.vehicle_id = v.id
       JOIN users c ON b.customer_id = c.id
       ORDER BY b.start_date DESC`
    );
    bookings = res.rows;
  } else {
    const res = await pool.query(
      `SELECT b.id, b.start_date, b.end_date, b.total_price, b.status,
              v.name as vehicle_name, v.daily_rate
       FROM bookings b
       JOIN vehicles v ON b.vehicle_id = v.id
       WHERE b.customer_id = $1
       ORDER BY b.start_date DESC`,
      [userId]
    );
    bookings = res.rows;
  }

  return bookings;
};



const updateBookingService = async (
  bookingId: number,
  userId: number,
  role: string
) => {
  // 1. Booking fetch
  const res = await pool.query(
    `SELECT * FROM bookings WHERE id = $1`,
    [bookingId]
  );
  const booking = res.rows[0];
  if (!booking) throw new Error("Booking not found");

  // 2. Vehicle fetch
  const vehicleRes = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [booking.vehicle_id]
  );
  const vehicle = vehicleRes.rows[0];

  const now = new Date();

  // Customer logic: cancel before start date
  if (role === "customer") {
    if (booking.customer_id !== userId) throw new Error("Unauthorized");
    if (new Date(booking.start_date) <= now)
      throw new Error("Cannot cancel after start date");

    await pool.query(
      `UPDATE bookings SET status='cancelled' WHERE id=$1`,
      [bookingId]
    );
    await pool.query(
      `UPDATE vehicles SET status='available' WHERE id=$1`,
      [vehicle.id]
    );
  }

  // Admin logic: mark returned
  if (role === "admin") {
    await pool.query(
      `UPDATE bookings SET status='returned' WHERE id=$1`,
      [bookingId]
    );
    await pool.query(
      `UPDATE vehicles SET status='available' WHERE id=$1`,
      [vehicle.id]
    );
  }

  return { ...booking, status: role === "customer" ? "cancelled" : "returned" };
};



export const bookServices = {
    createBookingService,
    getBookingsService,
    updateBookingService

}