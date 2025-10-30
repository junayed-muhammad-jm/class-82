"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRoute = void 0;
const express_1 = require("express");
const category_controller_1 = require("./category.controller");
const router = (0, express_1.Router)();
router.get("/all-categories", category_controller_1.CategoryController.allCategories);
router.post("/create", category_controller_1.CategoryController.create);
router.post("/update/:id", category_controller_1.CategoryController.update);
router.post("/delete/:id", category_controller_1.CategoryController.delete_cat);
router.get("/view-category/:id", category_controller_1.CategoryController.viewCategory);
exports.CategoryRoute = router;
//# sourceMappingURL=category.route.js.map