"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouter = void 0;
const express_1 = __importDefault(require("express"));
const users_controller_1 = require("./users.controller");
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = express_1.default.Router();
router.get("/", (0, auth_middleware_1.default)("customer"), users_controller_1.userControllers.getUser);
router.put("/:id", users_controller_1.userControllers.updateUser);
router.delete("/:id", users_controller_1.userControllers.deleteUser);
exports.usersRouter = router;
