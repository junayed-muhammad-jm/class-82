import { Router } from "express";
import { CategoryController } from "./category.controller";

const router = Router();
router.get("/all-categories", CategoryController.allCategories);

router.post("/create", CategoryController.create);
router.post("/update/:id", CategoryController.update);
router.post("/delete/:id", CategoryController.delete_cat);
router.get("/view-category/:id", CategoryController.viewCategory);

export const CategoryRoute = router;
