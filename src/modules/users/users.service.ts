import { pool } from "../../config/db"

const getUsers = async () => {
  const result = await pool.query(`
    SELECT id, name, email, phone, role
    FROM users
    ORDER BY id ASC
  `);

  return result;
};


const updatedUser = async (id: string,payload: Record<string, unknown>) => {
    const { name, email, phone, role} = payload;

    const result = await pool.query(`
           UPDATE users SET 
            name = COALESCE($1, name),
            email = COALESCE($2, email),
            phone = COALESCE($3, phone),
            role = COALESCE($4, role) WHERE id=$5 RETURNING * 
        `, [ name, email, phone, role, id])

    return result;
}

const deleteUser = async (id: string) => {
    const result = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING *`,
        [id]
    );
    return result;
};

export const userServices = {
    getUsers,
    updatedUser,
    deleteUser
}