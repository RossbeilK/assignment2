import { Router } from "express";
import ctrl from "../controllers/qualification.controller.js";

const router = Router();

router.get("/",    ctrl.list);
router.get("/:id", ctrl.get);
router.post("/",   ctrl.create);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);
router.delete("/",    ctrl.removeAll);

export default router;
