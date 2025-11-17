import { Router } from "express";
import ctrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = Router();

// public read routes
router.get("/", ctrl.list);
router.get("/:id", ctrl.get);

// admin-only write routes
router.post(
  "/",
  authCtrl.requireSignin,
  authCtrl.isAdmin,
  ctrl.create
);
router.put(
  "/:id",
  authCtrl.requireSignin,
  authCtrl.isAdmin,
  ctrl.update
);
router.delete(
  "/:id",
  authCtrl.requireSignin,
  authCtrl.isAdmin,
  ctrl.remove
);
router.delete(
  "/",
  authCtrl.requireSignin,
  authCtrl.isAdmin,
  ctrl.removeAll
);

export default router;
