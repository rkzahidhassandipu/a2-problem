"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_service_1 = require("./auth.service");
const signUp = async (req, res, next) => {
    try {
        const result = await auth_service_1.authServices.signUp(req.body);
        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            data: result
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const signIn = async (req, res) => {
    const result = await auth_service_1.authServices.signIn(req.body);
    try {
        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            data: result.user,
            token: result.token
        });
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
};
exports.authController = { signUp, signIn };
