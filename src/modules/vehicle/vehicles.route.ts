import express from "express"
import { vehicleControllers } from "./vehicles.controller";
const router = express.Router();
console.log("vehicleControllers =", vehicleControllers);

router.post('/', vehicleControllers.createVehicles);

router.get("/", vehicleControllers.getVehicles);
router.get("/:id", vehicleControllers.getSingleVehicles);
router.put("/:id", vehicleControllers.updateVehicles)
router.delete("/:id", vehicleControllers.deleteVehicles)

export const vehiclesRouter = router;