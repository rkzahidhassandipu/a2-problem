import { pool } from "../../config/db";


interface BookingPayload {
  vehicleId: number;
  customerId: number;
  customerEmail: string;
  startDate: string;
  endDate: string;
}

const bookService = {
  createBookingService: async (payload: BookingPayload) => {
  const { vehicleId, customerId, startDate, endDate } = payload;

  // 1️⃣ Get vehicle info
  const vehicleRes = await pool.query(
    "SELECT id, vehicle_name, registration_number, daily_rent_price, availability_status FROM vehicles WHERE id = $1",
    [vehicleId]
  );
  const vehicle = vehicleRes.rows[0];

  if (!vehicle) throw new Error("Vehicle not found");
  if (vehicle.availability_status === "booked") throw new Error("Vehicle already booked");

  // 2️⃣ Calculate rental duration and total price
  const start = new Date(startDate);
  const end = new Date(endDate);
  const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (duration <= 0) throw new Error("Invalid rental duration");

  const totalPrice = duration * Number(vehicle.daily_rent_price);

  // 3️⃣ Insert booking into database
  const bookingRes = await pool.query(
    `INSERT INTO bookings 
     (vehicle_id, customer_id, rent_start_date, rent_end_date, total_price, status)
     VALUES ($1, $2, $3, $4, $5, 'active') 
     RETURNING *`,
    [vehicleId, customerId, startDate, endDate, totalPrice]
  );
  const booking = bookingRes.rows[0];

  // 4️⃣ Update vehicle status to booked
  await pool.query(
    "UPDATE vehicles SET availability_status='booked' WHERE id=$1",
    [vehicleId]
  );

  // 5️⃣ Fetch customer info
  const customerRes = await pool.query(
    "SELECT name, email FROM users WHERE id = $1",
    [customerId]
  );
  const customer = customerRes.rows[0];

  // 6️⃣ Return nested format
  return {
    id: booking.id,
    customer_id: booking.customer_id,
    vehicle_id: booking.vehicle_id,
    rent_start_date: booking.rent_start_date,
    rent_end_date: booking.rent_end_date,
    total_price: booking.total_price,
    status: booking.status,
    customer: {
      name: customer.name,
      email: customer.email,
    },
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      registration_number: vehicle.registration_number,
    },
  };
 },
};




const getBookingsService = async (userId: number, role: string) => {
  try {
    if (role === "admin") {
      // Admin → get all bookings with customer and vehicle details
      const result = await pool.query(
        `SELECT 
            b.id, 
            b.rent_start_date, 
            b.rent_end_date, 
            b.total_price, 
            b.status,
            v.vehicle_name AS vehicle_name, 
            v.daily_rent_price AS daily_rent_price,
            u.name AS customer_name, 
            u.email AS customer_email
         FROM bookings b
         JOIN vehicles v ON b.vehicle_id = v.id
         JOIN users u ON b.customer_id = u.id
         ORDER BY b.rent_start_date DESC`
      );
      return result.rows;
    }

    // Customer → get only own bookings
    const result = await pool.query(
      `SELECT 
          b.id,
          b.rent_start_date,
          b.rent_end_date,
          b.total_price,
          b.status,
          v.vehicle_name AS vehicle_name,
          v.daily_rent_price AS daily_rent_price
       FROM bookings b
       JOIN vehicles v ON b.vehicle_id = v.id
       WHERE b.customer_id = $1
       ORDER BY b.rent_start_date DESC`,
      [userId]
    );

    return result.rows;
  } catch (err) {
    console.error("Error fetching bookings:", err);
    throw new Error("Failed to fetch bookings");
  }
};



const updateBookingService = async (bookingId: number, userId: number | null, role: string) => {
  // 1️⃣ Fetch booking
  const bookingRes = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [bookingId]);
  const booking = bookingRes.rows[0];
  if (!booking) throw new Error("Booking not found");

  // 2️⃣ Fetch vehicle
  const vehicleRes = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [booking.vehicle_id]);
  const vehicle = vehicleRes.rows[0];
  if (!vehicle) throw new Error("Vehicle not found");

  const now = new Date();
  let newStatus = booking.status;

  // 3️⃣ Role-based updates
  if (role === "customer") {
    if (booking.customer_id !== userId) throw new Error("Unauthorized");
    if (new Date(booking.rent_start_date) <= now) throw new Error("Cannot cancel after start date");

    await pool.query(`UPDATE bookings SET status='cancelled' WHERE id=$1`, [bookingId]);
    await pool.query(`UPDATE vehicles SET availability_status='available' WHERE id=$1`, [vehicle.id]);
    newStatus = "cancelled";
  } else if (role === "admin") {
    await pool.query(`UPDATE bookings SET status='returned' WHERE id=$1`, [bookingId]);
    await pool.query(`UPDATE vehicles SET availability_status='available' WHERE id=$1`, [vehicle.id]);
    newStatus = "returned";
  } else if (role === "system") {
    // Auto-return logic
    if (booking.status === "active" && new Date(booking.rent_end_date) < now) {
      await pool.query(`UPDATE bookings SET status='returned' WHERE id=$1`, [bookingId]);
      await pool.query(`UPDATE vehicles SET availability_status='available' WHERE id=$1`, [vehicle.id]);
      newStatus = "returned";
    }
  }

  // 4️⃣ Fetch customer info for nested response
  const customerRes = await pool.query(`SELECT name, email FROM users WHERE id = $1`, [booking.customer_id]);
  const customer = customerRes.rows[0];

  return {
    id: booking.id,
    customer_id: booking.customer_id,
    vehicle_id: booking.vehicle_id,
    rent_start_date: booking.rent_start_date,
    rent_end_date: booking.rent_end_date,
    total_price: booking.total_price,
    status: newStatus,
    customer: {
      name: customer.name,
      email: customer.email,
    },
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      registration_number: vehicle.registration_number,
    },
  };
};



export const bookServices = {
    bookService,
    getBookingsService,
    updateBookingService

}