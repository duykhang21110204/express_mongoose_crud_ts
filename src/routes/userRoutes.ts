import express from "express";
import * as userController from "../controllers/userController";

const router = express.Router();

router.get("/", userController.getAll);
router.post("/create", userController.create);
router.post("/update/:id", userController.update);
router.get("/delete/:id", userController.remove);

export default router;