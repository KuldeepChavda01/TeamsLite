import { body } from 'express-validator';
import mongoose from 'mongoose';

export const teamValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage("Team name is required")
        .isLength({ min: 3 }).withMessage("Team name must be at least 3 characters long"),

    body('manager')
        .notEmpty().withMessage("Manager ID is required")
        .custom((value) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                throw new Error("Invalid Manager ID format");
            }
            return true;
        }),

    body('members')
        .optional()
        .isArray().withMessage("Members must be an array of IDs")
        .custom((members) => {
            const isValid = members.every(id => mongoose.Types.ObjectId.isValid(id));
            if (!isValid) {
                throw new Error("One or more Member IDs are invalid");
            }
            return true;
        })
];