import { Router } from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import { addMood, getMoods } from "../controllers/moodController.js";

const router = Router();

// get all the moods
router.get("/", protectRoute, getMoods)


// add the data of the mood
router.post("/:moodID", protectRoute, addMood)

export default router;
