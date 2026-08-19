import type {
  Request,
  Response
} from "express";

import {
  Category
} from "../models/category.model";

// Create a new category
export async function createCategory(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const category =
      await Category.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: category
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create category"
    });

  }
}
// Get all categories
export async function getCategories(
  _request: Request,
  response: Response
): Promise<void> {

  try {

    const categories =
      await Category
        .find()
        .sort({
          createdAt: -1
        });

    response.json({
      success: true,
      count: categories.length,
      data: categories
    });

  } catch (error) {

    response.status(500).json({
      success: false,
      message: "Could not load categories"
    });

  }
}
// Get a single category by id
export async function getCategoryById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const category =
      await Category.findById(
        request.params.id
      );

    if (!category) {

      response.status(404).json({
        success: false,
        message: "Category not found"
      });

      return;
    }

    response.json({
      success: true,
      data: category
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid category id"
    });

  }
}
// Update a category by id
export async function updateCategory(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const category =
      await Category.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!category) {

      response.status(404).json({
        success: false,
        message: "Category not found"
      });

      return;
    }

    response.json({
      success: true,
      data: category
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update category"
    });

  }
}
// Delete a category by id
export async function deleteCategory(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const category =
      await Category.findByIdAndDelete(
        request.params.id
      );

    if (!category) {

      response.status(404).json({
        success: false,
        message: "Category not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Category deleted"
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid category id"
    });

  }
}