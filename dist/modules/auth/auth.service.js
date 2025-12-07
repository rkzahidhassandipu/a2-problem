"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = require("../../config/db");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../../config"));
const signUp = async (payload) => {
    const { name, phone, role = "customer" } = payload;
    const email = payload.email;
    const password = payload.password;
    if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
    }
    const existingUser = await db_1.pool.query(`
            SELECT * FROM users WHERE email = $1
        `, [email.toLowerCase()]);
    if (existingUser.rows.length > 0) {
        throw new Error("Email already exists");
    }
    const hashedPass = await bcrypt_1.default.hash(password, 10);
    const result = await db_1.pool.query(`
        INSERT INTO users(name, email, password, phone, role) VALUES ($1, $2, $3, $4,$5) RETURNING name, email, phone, role
        `, [name, email.toLowerCase(), hashedPass, phone, role]);
    return result.rows[0];
};
const signIn = async (payload) => {
    const email = payload.email;
    const password = payload.password;
    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    const result = await db_1.pool.query(`SELECT * FROM users WHERE email=$1`, [
        email.toLocaleLowerCase(),
    ]);
    const user = result.rows[0];
    if (!user) {
        throw new Error("Invalid email or password");
    }
    const isMatch = await bcrypt_1.default.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }
    const token = jsonwebtoken_1.default.sign({
        id: user.id,
        email: user.email,
        password: user.password,
    }, config_1.default.jwt_secret, { expiresIn: "1h" });
    const { password: _, ...userData } = user;
    return { user: userData, token };
};
exports.authServices = {
    signUp,
    signIn,
};
