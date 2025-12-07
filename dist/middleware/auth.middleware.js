"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config"));
const verifyToken = (...roles) => {
    return (req, res, next) => {
        try {
            const token = req.headers.authorization;
            if (!token)
                return res
                    .status(500)
                    .json({ success: false, message: "Token missing" });
            const decoded = jsonwebtoken_1.default.verify(token, config_1.default.jwt_secret);
            req.user = decoded;
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(500).json({
                    error: "unauthorized"
                });
            }
            return next();
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };
};
exports.default = verifyToken;
