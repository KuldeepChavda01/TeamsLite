import express from "express";
import {
    createTask,
    getTasks,
    updateTaskStatus,
    deleteTask
} from "../controllers/taskController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { taskValidator } from "../validators/taskValidator.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin", "manager"),
    taskValidator,
    createTask
);

router.get(
    "/",
    protect,
    getTasks
);

router.patch(
    "/:id",
    protect,
    updateTaskStatus
);

router.delete(
    "/:id",
    protect,
    authorize("admin"),
    deleteTask
);

export default router;