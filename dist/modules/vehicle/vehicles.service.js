"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleService = void 0;
const db_1 = require("../../config/db");
const createVehicles = async (payload) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status = "available", } = payload;
    const existing = await db_1.pool.query(`SELECT * FROM vehicles WHERE registration_number = $1`, [registration_number]);
    if (existing.rows.length > 0) {
        throw new Error("Vehicle with this registration_number already exists");
    }
    const result = await db_1.pool.query(`INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status)
   VALUES ($1, $2, $3, $4, $5)
   RETURNING *;`, [
        vehicle_name,
        type,
        registration_number,
        daily_rent_price,
        availability_status,
    ]);
    return result;
};
const getVehicles = async () => {
    const result = await db_1.pool.query(`SELECT * FROM vehicles`);
    return result;
};
const getSingleVehicles = async (id) => {
    const result = await db_1.pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);
    return result;
};
const updateVehicles = async (id, daily_rent_price, availability_status) => {
    const result = await db_1.pool.query(`UPDATE vehicles SET daily_rent_price= COALESCE($1, daily_rent_price), availability_status = COALESCE($2, availability_status)WHERE id = $3 RETURNING *`, [daily_rent_price, availability_status, id]);
    return result;
};
const deleteVehicles = async (id) => {
    const result = await db_1.pool.query(`DELETE FROM vehicles WHERE id = $1`, [id]);
    return result;
};
exports.vehicleService = {
    createVehicles,
    getVehicles,
    updateVehicles,
    getSingleVehicles,
    deleteVehicles
};
