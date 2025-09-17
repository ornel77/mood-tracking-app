import { Router } from "express";
import { login, logout, signup } from "../controllers/authController.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = Router();

router.post("/signup", signup)
router.post("/login", login)
router.post("logout", logout)

router.get("/me", protectRoute, (req, res) => {
    res.send({
        success: true,
        user: req.user
    })
})

export default router;
