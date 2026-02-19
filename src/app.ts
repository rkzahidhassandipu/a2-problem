import dotenv from "dotenv";
import express, { Request, Response } from "express";
import path from "path";
import initDB from "./config/db";
import { vehiclesRouter } from "./modules/vehicle/vehicles.route";
import { usersRouter } from "./modules/users/users.route";
import { authRouter } from "./modules/auth/auth.route";
import { bookRouter } from "./modules/booking/book.route";


const app = express();
dotenv.config({path: path.join(process.cwd(), ".env")})
app.use(express.json())
initDB();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Next Level Developer')
})

// Vehicles CRUD
app.use("/api/v1/vehicles", vehiclesRouter);

// users get 
app.use("/api/v1/users", usersRouter)

// auth route 
app.use("/api/v1/auth", authRouter)

// book route
app.use("/api/v1/bookings", bookRouter)

export default app;