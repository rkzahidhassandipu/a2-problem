"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const db_1 = __importDefault(require("./config/db"));
const vehicles_route_1 = require("./modules/vehicle/vehicles.route");
const users_route_1 = require("./modules/users/users.route");
const auth_route_1 = require("./modules/auth/auth.route");
const book_route_1 = require("./booking/book.route");
const app = (0, express_1.default)();
dotenv_1.default.config({ path: path_1.default.join(process.cwd(), ".env") });
app.use(express_1.default.json());
(0, db_1.default)();
app.get('/', (req, res) => {
    res.send('Hello Next Level Developer');
});
// Vehicles CRUD
app.use("/api/v1/vehicles", vehicles_route_1.vehiclesRouter);
// users get 
app.use("/api/v1/users", users_route_1.usersRouter);
// auth route 
app.use("/api/v1/auth", auth_route_1.authRouter);
// book route
app.use("/api/v1/bookings", book_route_1.bookRouter);
exports.default = app;
