import express from "express";
import mongoose from "mongoose";
import Blog from "../models/Blog.js";

const router = express.Router();

// Add Blog
router.post("/", async (req, res) => {
    try {
        const blog = await Blog.create(req.body);

        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Get All Blogs
router.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find();

        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Update Blog
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid blog ID",
            });
        }

        const blog = await Blog.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Delete Blog
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid blog ID",
            });
        }

        const blog = await Blog.findByIdAndDelete(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        res.status(200).json({
            message: "Blog deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;