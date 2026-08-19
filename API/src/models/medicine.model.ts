import {
  model,
  Schema
} from "mongoose";

export type MedicineType =
  | "Tablets"
  | "Syrup"
  | "Injection";

export interface MedicineDocument {
  name: string;
  description: string;
  stockQuantity: number;
  price: number;
  type: MedicineType;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const medicineSchema =
  new Schema<MedicineDocument>(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },

      description: {
        type: String,
        required: true,
        trim: true
      },

      stockQuantity: {
        type: Number,
        required: true,
        min: 0
      },

      price: {
        type: Number,
        required: true,
        min: 0
      },

      type: {
        type: String,
        enum: [
          "Tablets",
          "Syrup",
          "Injection"
        ],
        required: true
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

export const Medicine =
  model<MedicineDocument>(
    "Medicine",
    medicineSchema
  );