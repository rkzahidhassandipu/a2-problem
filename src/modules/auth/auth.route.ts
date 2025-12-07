import express from "express"
import { authController } from "./auth.controller";
import verifyToken from "../../middleware/auth.middleware";

const router = express.Router();

router.post("/signup", authController.signUp);
router.post("/signin", authController.signIn);

export const authRouter = router;