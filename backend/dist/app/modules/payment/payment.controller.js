"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catcAsync_1 = require("../../utils/catcAsync");
const payment_service_1 = require("./payment.service");
const success = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const email = req.query.email;
    const updateUserInfo = await payment_service_1.PaymentService.success(email);
    res.status(http_status_codes_1.default.OK).json(updateUserInfo);
});
exports.PaymentController = {
    success,
};
//# sourceMappingURL=payment.controller.js.map