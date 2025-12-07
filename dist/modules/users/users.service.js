"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const db_1 = require("../../config/db");
const getUsers = async () => {
    const result = await db_1.pool.query(`
    SELECT id, name, email, phone, role
    FROM users
    ORDER BY id ASC
  `);
    return result;
};
const updatedUser = async (id, payload) => {
    const { name, email, phone, role } = payload;
    const result = await db_1.pool.query(`
           UPDATE users SET 
            name = COALESCE($1, name),
            email = COALESCE($2, email),
            phone = COALESCE($3, phone),
            role = COALESCE($4, role) WHERE id=$5 RETURNING * 
        `, [name, email, phone, role, id]);
    return result;
};
const deleteUser = async (id) => {
    const result = await db_1.pool.query(`DELETE FROM users WHERE id = $1 RETURNING *`, [id]);
    return result;
};
exports.userServices = {
    getUsers,
    updatedUser,
    deleteUser
};
