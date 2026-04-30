import { body } from 'express-validator';
import mongoose from 'mongoose';

export const taskValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage("Task title is required")
        .isLength({ min: 3 }).withMessage("Title must be at least 3 characters long"),

    body('description')
        .optional()
        .trim(),

    body('status')
        .optional()
        .isIn(['todo', 'in-progress', 'done']).withMessage("Invalid status"),

    body('assignedTo')
        .notEmpty().withMessage("Assignee ID is required")
        .custom((value) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                throw new Error("Invalid User ID format");
            }
            return true;
        }),

    body('teamId')
        .notEmpty().withMessage("Team ID is required")
        .custom((value) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                throw new Error("Invalid Team ID format");
            }
            return true;
        })
];