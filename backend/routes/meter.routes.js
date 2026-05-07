import express from "express";
import { create, assign, meters, unassign } from "../controllers/meter.controller.js";
import { authMiddleware } from "../middlewares/auth.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  create
);

router.post(
  "/assign",
  authMiddleware,
  roleMiddleware("ADMIN"),
  assign
);

router.get(
  "/:address",
  authMiddleware,
  meters
);

router.post(
  "/unassign",
  authMiddleware,
  roleMiddleware("ADMIN"),
  unassign
);

export default router;