import bcrypt from "bcrypt";
import { pool } from "../../config/db";
import jwt from "jsonwebtoken";
import config from "../../config";

const signUp = async (payload: Record<string, unknown>) => {
  const { name, phone, role = "customer" } = payload;
  const email = payload.email as string;
  const password = payload.password as string;

  if (!password || password.length < 6) {
    throw new Error("Password must be at least 6 characters long");
  }

  // Check if user exists
  const existingUser = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email.toLowerCase()]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("Email already exists");
  }

  // Hash password
  const hashedPass = await bcrypt.hash(password, 10);

  // Insert user
  const result = await pool.query(
    `INSERT INTO users(name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, phone, role`,
    [name, email.toLowerCase(), hashedPass, phone, role]
  );

  const user = result.rows[0];

  // Generate JWT token
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    config.jwt_secret as string,
    { expiresIn: "1d" }
  );

  return {
    user,
    token
  };
};


const signIn = async (payload: Record<string, unknown>) => {
  const email = payload.email as string;
  const password = payload.password as string;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email.toLocaleLowerCase(),
  ]);
  const user = result.rows[0];

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      password: user.password,
      role: user.role
    },
    config.jwt_secret as string,
    { expiresIn: "7d" }
  );

  const {password: _, ...userData} = user;
  return { user: userData, token };
};

export const authServices = {
  signUp,
  signIn,
};
