import Task from "../models/Task.js";
import Team from "../models/Team.js";
import { validationResult } from "express-validator";

export const createTask = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors.array()
        });
    }

    try {
        const { title, description, status, assignedTo, teamId } = req.body;

        const task = new Task({
            title,
            description,
            status,
            assignedTo,
            teamId,
            createdBy: req.user.id
        });

        await task.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const getTasks = async (req, res) => {
    try {
        const userId = req.user.id;
        const role = req.user.role;

        let query = {};

        if (role === "employee") {
            query = { assignedTo: userId };
        } else if (role === "manager") {
            const team = await Team.findOne({ manager: userId });
            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: "No team found for this manager"
                });
            }
            query = { teamId: team._id };
        }

        const tasks = await Task.find(query)
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email")
            .populate("teamId", "name");

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            tasks
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const taskId = req.params.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found!"
            });
        }

        if (req.user.role === "employee" && task.assignedTo.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this task"
            });
        }

        task.status = status;
        await task.save();

        res.status(200).json({
            success: true,
            message: "Status updated successfully",
            task
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found!"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};