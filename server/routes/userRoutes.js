import { Router } from "express";
import { updateProfile } from "../controllers/userController.js";

const router = Router();

router.put("/:id", updateProfile)

export default router;
