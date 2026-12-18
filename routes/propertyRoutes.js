import express from "express";
import mongoose from "mongoose";
import Property from "../models/Property.js";

const router = express.Router();

// Add Property
router.post("/", async (req, res) => {
    try {
        const property = await Property.create(req.body);

        res.status(201).json(property);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Get All Properties
router.get("/", async (req, res) => {
    try {
        const properties = await Property.find();

        res.status(200).json(properties);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        res.json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Property
router.put("/:id", async (req, res) => {
    try {
        const property = await Property.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        res.status(200).json(property);
    } catch (error) {
        console.error("Update error:", error);

        res.status(500).json({
            message: error.message,
        });
    }
});

// Delete Property
router.delete("/:id", async (req, res) => {
    try {
        const property = await Property.findByIdAndDelete(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        res.status(200).json({
            message: "Property deleted successfully",
        });
    } catch (error) {
        console.error("Delete error:", error);

        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;