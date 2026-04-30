import express from "express";
import { createTeam, getAllTeams, getMyTeam } from "../controllers/teamController.js";
import { teamValidator } from "../validators/teamValidator.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin"),
    teamValidator,
    createTeam
);

router.get("/my-team", protect, getMyTeam);

router.get("/teams", protect, authorize("admin"), getAllTeams)

export default router;