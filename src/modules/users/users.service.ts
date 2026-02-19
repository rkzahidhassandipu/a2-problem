import { pool } from "../../config/db"


interface UserPayload {
    name?: string;
    email?: string;
    phone?: string;
    role?: string;
}
const getUsers = async () => {
  const result = await pool.query(`
    SELECT id, name, email, phone, role
    FROM users
    ORDER BY id ASC
  `);

  return result;
};


interface UserPayload {
  name?: string;
  email?: string;
  phone?: string;
  role?: string; // only admin can update
}

const updatedUser = async (
  id: number,           
  payload: UserPayload, 
  loggedInUserId: number, 
  loggedInUserRole: string
) => {
  const { name, email, phone, role } = payload;

  // 1️⃣ Customer cannot update another user's info
  if (loggedInUserRole === "customer" && id !== loggedInUserId) {
    throw new Error("Unauthorized: cannot update other users");
  }

  // 2️⃣ Customer cannot update role
  const newRole = loggedInUserRole === "admin" ? role : undefined;

  // 3️⃣ Update user
  const result = await pool.query(
    `
    UPDATE users SET 
      name = COALESCE($1, name),
      email = COALESCE($2, email),
      phone = COALESCE($3, phone),
      role = COALESCE($4, role)
    WHERE id = $5
    RETURNING id, name, email, phone, role
    `,
    [name, email, phone, newRole, id]
  );

  if (result.rows.length === 0) throw new Error("User not found");

  return result.rows[0];
};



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