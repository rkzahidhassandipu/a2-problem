import { pool } from "../../config/db";

const createVehicles = async (payload: Record<string, unknown>) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status = "available",
  } = payload;

  const existing = await pool.query(
    `SELECT * FROM vehicles WHERE registration_number = $1`,
    [registration_number]
  );

  if(existing.rows.length > 0){
    throw new Error("Vehicle with this registration_number already exists");
  }
  const result = await pool.query(
    `INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status)
   VALUES ($1, $2, $3, $4, $5)
   RETURNING *;`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
    ]
  );

  return result;
};

const getVehicles = async () =>{
    const result = await pool.query(`SELECT * FROM vehicles`);
    return result
}

const getSingleVehicles = async (vehicleId: string) => {
    const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [vehicleId])
    return result
}

const updateVehicles = async (vehicleId: string, daily_rent_price: string, availability_status: string) => {
    const result = await pool.query(`UPDATE vehicles SET daily_rent_price= COALESCE($1, daily_rent_price), availability_status = COALESCE($2, availability_status)WHERE id = $3 RETURNING *`,
        [daily_rent_price, availability_status, vehicleId]
    )
    return result;
}


const deleteVehicles = async (vehicleId: string) => {
    const result = await pool.query(`DELETE FROM vehicles WHERE id = $1`,[vehicleId])
    return result;
}



export const vehicleService = {
  createVehicles,
  getVehicles,
  updateVehicles,
  getSingleVehicles,
  deleteVehicles
};
