import express from "express";
import mongoose from "mongoose";
import Agent from "../models/Agent.js";

const router = express.Router();

// Add Agent
router.post("/", async (req, res) => {
    try {
        const agent = await Agent.create(req.body);

        res.status(201).json(agent);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Get All Agents
router.get("/", async (req, res) => {
    try {
        const agents = await Agent.find();

        res.status(200).json(agents);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Update Agent
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid agent ID",
            });
        }

        const agent = await Agent.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!agent) {
            return res.status(404).json({
                message: "Agent not found",
            });
        }

        res.status(200).json(agent);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Delete Agent
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid agent ID",
            });
        }

        const agent = await Agent.findByIdAndDelete(id);

        if (!agent) {
            return res.status(404).json({
                message: "Agent not found",
            });
        }

        res.status(200).json({
            message: "Agent deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;