import express from "express";
import verifyToken from "../../middleware/auth.middleware";
import { bookController } from "./book.controller";

const router = express.Router();

router.post("/",verifyToken("admin", "customer"), bookController.createBooking);
router.get("/",verifyToken("admin", "customer"), bookController.getBookings);
router.put("/:bookingId", verifyToken("admin", "customer"), bookController.updateBooking)

export const bookRouter = router;
// verifyToken("customer", "admin"),