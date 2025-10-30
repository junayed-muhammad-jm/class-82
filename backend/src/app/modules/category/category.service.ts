import { Request } from "express";
import { Category } from "./category.model";

const create = async (req: Request) => {
  const createCategory = await Category.insertOne(req.body);
  return createCategory;
};

const update = async (req: Request, id: string) => {
  const createCategory = await Category.findByIdAndUpdate(id, req.body);
  return createCategory;
};

export const CategoryService = {
  create,
  update,
};
