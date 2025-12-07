"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userControllers = void 0;
const users_service_1 = require("./users.service");
const getUser = async (req, res) => {
    try {
        const result = await users_service_1.userServices.getUsers();
        res.status(200).json({
            success: true,
            message: "user info successfully fetched",
            data: result.rows
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            details: error
        });
    }
};
const updateUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await users_service_1.userServices.updatedUser(id, req.body);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "user not found",
                data: result.rows[0]
            });
        }
        return res.status(200).json({
            success: true,
            message: "user updated successfully",
            data: result.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }
        const result = await users_service_1.userServices.deleteUser(id);
        if (!result || result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "User is not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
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
exports.userControllers = {
    getUser,
    updateUser,
    deleteUser
};
