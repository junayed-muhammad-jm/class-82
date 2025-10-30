"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const use_model_1 = require("../user/use.model");
const success = async (email) => {
    const updateUser = await use_model_1.User.updateOne({
        email,
    }, {
        isPremium: true,
    });
    return {
        status: "successfully",
        message: "payment successfully added",
    };
};
exports.PaymentService = {
    success,
};
//# sourceMappingURL=payment.service.js.map