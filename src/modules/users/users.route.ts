import express from "express";
import { userControllers } from "./users.controller";
import verifyToken from "../../middleware/auth.middleware";
const router = express.Router();

router.get("/", verifyToken("admin"), userControllers.getUser);
router.put("/:id", verifyToken("admin", "customer"), userControllers.updateUser)
router.delete("/:id", verifyToken("admin"), userControllers.deleteUser)

export const usersRouter = router;