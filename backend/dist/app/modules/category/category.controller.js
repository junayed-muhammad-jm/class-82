"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catcAsync_1 = require("../../utils/catcAsync");
const category_service_1 = require("./category.service");
const category_model_1 = require("./category.model");
const allCategories = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await category_model_1.Category.find({});
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "all users successfully",
        data,
    });
});
const create = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await category_service_1.CategoryService.create(req);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "category added successfully",
        data,
    });
});
const update = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await category_service_1.CategoryService.update(req, req.params.id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "category updated successfully",
        data,
    });
});
const delete_cat = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await category_model_1.Category.findByIdAndDelete(req.params.id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "category removed successfully",
        data,
    });
});
const viewCategory = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const id = req.params.id;
    const data = await category_model_1.Category.findById(id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "Data retrieved successfully",
        data,
    });
});
exports.CategoryController = {
    create,
    allCategories,
    viewCategory,
    update,
    delete_cat,
};
//# sourceMappingURL=category.controller.js.map