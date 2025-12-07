"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehiclesRouter = void 0;
const express_1 = __importDefault(require("express"));
const vehicles_controller_1 = require("./vehicles.controller");
const router = express_1.default.Router();
console.log("vehicleControllers =", vehicles_controller_1.vehicleControllers);
router.post('/', vehicles_controller_1.vehicleControllers.createVehicles);
router.get("/", vehicles_controller_1.vehicleControllers.getVehicles);
router.get("/:id", vehicles_controller_1.vehicleControllers.getSingleVehicles);
router.put("/:id", vehicles_controller_1.vehicleControllers.updateVehicles);
router.delete("/:id", vehicles_controller_1.vehicleControllers.deleteVehicles);
exports.vehiclesRouter = router;
