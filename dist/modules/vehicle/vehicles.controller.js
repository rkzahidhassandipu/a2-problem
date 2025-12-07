"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleControllers = void 0;
const vehicles_service_1 = require("./vehicles.service");
const createVehicles = async (req, res) => {
    try {
        const result = await vehicles_service_1.vehicleService.createVehicles(req.body);
        return res.status(201).json({
            success: true,
            message: "Vehicles created successfully",
            data: result.rows[0],
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create vehicles",
            error: error.message,
        });
    }
};
const getVehicles = async (req, res) => {
    try {
        const result = await vehicles_service_1.vehicleService.getVehicles();
        res.status(200).json({
            success: true,
            message: "vehicle retrieved successfully",
            data: result.rows,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            details: error,
        });
    }
};
const getSingleVehicles = async (req, res) => {
    try {
        const result = await vehicles_service_1.vehicleService.getSingleVehicles(req.params.id);
        if (result.rows.length === 0) {
            res.status(400).json({
                success: false,
                message: "Vehicles is not found!"
            });
        }
        res.status(200).json({
            success: true,
            message: "Vehicles fetched successfully",
            data: result.rows
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateVehicles = async (req, res) => {
    const { id } = req.params;
    const { daily_rent_price, availability_status } = req.body;
    try {
        const result = await vehicles_service_1.vehicleService.updateVehicles(id, daily_rent_price, availability_status);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "vehicles not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "vehicles updated successfully",
            data: result.rows[0]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteVehicles = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Vehicles ID is required"
            });
        }
        const result = await vehicles_service_1.vehicleService.deleteVehicles(id);
        if (!result || result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Vehicles not found!"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Vehicles deleted successfully"
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
exports.vehicleControllers = {
    createVehicles,
    getVehicles,
    updateVehicles,
    getSingleVehicles,
    deleteVehicles
};
