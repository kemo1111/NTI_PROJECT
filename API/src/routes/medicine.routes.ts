import {
  Router
} from "express";

import {
  createMedicine,
  deleteMedicine,
  getMedicineById,
  getMedicines,
  updateMedicine
} from "../controllers/medicine.controller";

const router = Router();

router.post(
  "/",
  createMedicine
);

router.get(
  "/",
  getMedicines
);

router.get(
  "/:id",
  getMedicineById
);

router.patch(
  "/:id",
  updateMedicine
);

router.delete(
  "/:id",
  deleteMedicine
);

export default router;