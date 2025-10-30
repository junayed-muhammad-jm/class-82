"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const category_model_1 = require("./category.model");
const create = async (req) => {
    const createCategory = await category_model_1.Category.insertOne(req.body);
    return createCategory;
};
const update = async (req, id) => {
    const createCategory = await category_model_1.Category.findByIdAndUpdate(id, req.body);
    return createCategory;
};
exports.CategoryService = {
    create,
    update,
};
//# sourceMappingURL=category.service.js.map