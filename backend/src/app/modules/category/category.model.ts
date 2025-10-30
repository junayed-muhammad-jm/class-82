import mongoose from "mongoose";

const CategoryModel = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
  
  },
  { timestamps: true, versionKey: "" }
);

export const Category = mongoose.model("Category", CategoryModel);
