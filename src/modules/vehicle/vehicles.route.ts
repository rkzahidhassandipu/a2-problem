import express from "express"
import { vehicleControllers } from "./vehicles.controller";
import verifyToken from "../../middleware/auth.middleware";
const router = express.Router();

router.post('/', verifyToken("admin"), vehicleControllers.createVehicles);
router.get("/", vehicleControllers.getVehicles);
router.get("/:vehicleId", vehicleControllers.getSingleVehicles);
router.put("/:vehicleId", verifyToken("admin"), vehicleControllers.updateVehicles)
router.delete("/:vehicleId", verifyToken("admin"), vehicleControllers.deleteVehicles)

export const vehiclesRouter = router;