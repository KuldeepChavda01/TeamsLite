import Team from "../models/Team.js";
import User from "../models/User.js";
import { validationResult } from "express-validator";

export const createTeam = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
        const { name, manager, members } = req.body;

        const foundManager = await User.findById(manager);

        if (foundManager) {
            console.log("User Found:", foundManager.name, "Role:", foundManager.role);
        } else {
            console.log("No User found with ID:", manager);
        }

        if (!foundManager || foundManager.role !== "manager") {
            return res.status(400).json({
                success: false,
                message: "Assigned manager must belong to a user with the 'manager' role"
            });
        }

        const team = new Team({
            name,
            manager,
            members: members || []
        });

        await team.save();

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            team
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const getMyTeam = async (req, res) => {
    try {
        const userId = req.user.id;
        const role = req.user.role;

        let team;
        if (role === "manager") {
            team = await Team.findOne({ manager: userId }).populate("members", "name email");
        } else if (role === "admin") {
            team = await Team.find({}).populate("manager members", "name email");
        } else {
            team = await Team.findOne({ members: userId }).populate("manager members", "name email");
        }

        if (!team || (Array.isArray(team) && team.length === 0)) {
            return res.status(404).json({
                success: false,
                message: "No team found"
            });
        }

        res.status(200).json({
            success: true,
            team
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find({})
            .populate("manager", "name email")
            .populate("members", "name email");

        res.status(200).json({
            success: true,
            count: teams.length,
            teams,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error: Could not fetch teams"
        });
    }
};