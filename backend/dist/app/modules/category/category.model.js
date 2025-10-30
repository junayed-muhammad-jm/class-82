"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const CategoryModel = new mongoose_1.default.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
        minlength: 2,
        maxlength: 50,
    },
}, { timestamps: true, versionKey: "" });
exports.Category = mongoose_1.default.model("Category", CategoryModel);
//# sourceMappingURL=category.model.js.map