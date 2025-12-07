import express from "express";
import { userControllers } from "./users.controller";
import verifyToken from "../../middleware/auth.middleware";
const router = express.Router();

router.get("/", verifyToken("customer"), userControllers.getUser);
router.put("/:id", userControllers.updateUser)
router.delete("/:id", userControllers.deleteUser)

export const usersRouter = router;