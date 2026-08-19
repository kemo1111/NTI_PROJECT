import {
  model,
  Schema
} from "mongoose";

export interface CategoryDocument {
  title: string;
  description: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema =
  new Schema<CategoryDocument>(
    {
      title: {
        type: String,
        required: true,
        trim: true
      },

      description: {
        type: String,
        required: true,
        trim: true
      },

      active: {
        type: Boolean,
        default: true
      }
    },

    {
      timestamps: true
    }
  );

export const Category =
  model<CategoryDocument>(
    "Category",
    categorySchema
  );