import type {
  Request,
  Response
} from "express";

import {
  Medicine
} from "../models/medicine.model";

// Create a new medicine
export async function createMedicine(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const medicine =
      await Medicine.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: medicine
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create medicine"
    });

  }
}
// Get all medicines
export async function getMedicines(
  _request: Request,
  response: Response
): Promise<void> {

  const medicines =
    await Medicine
      .find()
      .sort({
        createdAt: -1
      });

  response.json({
    success: true,
    count: medicines.length,
    data: medicines
  });
}
// Get a medicine by ID
export async function getMedicineById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const medicine =
      await Medicine.findById(
        request.params.id
      );

    if (!medicine) {

      response.status(404).json({
        success: false,
        message: "Medicine not found"
      });

      return;
    }

    response.json({
      success: true,
      data: medicine
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid medicine id"
    });

  }
}
// Update a medicine by ID
export async function updateMedicine(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const medicine =
      await Medicine.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!medicine) {

      response.status(404).json({
        success: false,
        message: "Medicine not found"
      });

      return;
    }

    response.json({
      success: true,
      data: medicine
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update medicine"
    });

  }
}
// Delete a medicine by ID
export async function deleteMedicine(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const medicine =
      await Medicine.findByIdAndDelete(
        request.params.id
      );

    if (!medicine) {

      response.status(404).json({
        success: false,
        message: "Medicine not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Medicine deleted"
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid medicine id"
    });

  }
}