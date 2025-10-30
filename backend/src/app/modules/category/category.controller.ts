import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catsAsync } from "../../utils/catcAsync";
import { CategoryService } from "./category.service";
import { Category } from "./category.model";

const allCategories = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await Category.find({});
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "all users successfully",
      data,
    });
  }
);

const create = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await CategoryService.create(req);
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "category added successfully",
      data,
    });
  }
);

const update = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await CategoryService.update(req, req.params.id as string);
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "category updated successfully",
      data,
    });
  }
);

const delete_cat = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await Category.findByIdAndDelete(req.params.id);
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "category removed successfully",
      data,
    });
  }
);

const viewCategory = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const data = await Category.findById(id);
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "Data retrieved successfully",
      data,
    });
  }
);

export const CategoryController = {
  create,
  allCategories,
  viewCategory,
  update,
  delete_cat,
};
