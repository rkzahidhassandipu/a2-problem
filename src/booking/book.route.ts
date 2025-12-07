import express from "express";
import verifyToken from "../middleware/auth.middleware";
import { bookController } from "./book.controller";

const router = express.Router();

router.post("/",  bookController.createBooking);
router.get("/",  bookController.getBookings);
router.put("/:bookingId", bookController.updateBooking)

export const bookRouter = router;
// verifyToken("customer", "admin"),