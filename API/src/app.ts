import express from "express";
import cors from "cors";

import categoryRouter
  from "./routes/category.routes";
import medicineRouter
  from "./routes/medicine.routes";

const app = express();

app.use(express.json());

app.use(cors({
      origin: "http://localhost:4200"
}));

app.get(
  "/api/health",
  (_request, response) => {

    response.json({
      success: true,
      message: "API is running"
    });
  }
);

app.use(
  "/api/categories",
  categoryRouter
);

app.use(
  "/api/medicines",
  medicineRouter
);

export default app;