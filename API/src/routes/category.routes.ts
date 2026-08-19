import {
  Router
} from "express";

import {
  createCategory,
  deleteCategory,
  getCategoryById,
  getCategories,
  updateCategory
} from "../controllers/category.controller";

const router = Router();

router.post(
  "/",
  createCategory
);

router.get(
  "/",
  getCategories
);

router.get(
  "/:id",
  getCategoryById
);

router.patch(
  "/:id",
  updateCategory
);

router.delete(
  "/:id",
  deleteCategory
);

export default router;