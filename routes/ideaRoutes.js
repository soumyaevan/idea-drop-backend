import express from "express";
import Idea from "../models/Idea.js";
import mongoose from "mongoose";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route           GET /api/ideas
// @description     Get all ideas
// @access           Public
// @limit           Optional query parameter to limit the result
router.get("/", async (req, res, next) => {
  try {
    const limit = parseInt(req.query._limit);
    const query = Idea.find().sort({ createdAt: -1 });

    if (!isNaN(limit)) {
      query.limit(limit);
    }

    const ideas = await query.exec();
    res.json(ideas);
  } catch (error) {
    console.error(error);
    next(error);
  }
});

// @route           GET /api/ideas/:id
// @description     Get single idea
// @access           Public
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }
    const idea = await Idea.findById(id);
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }
    res.json(idea);
  } catch (error) {
    console.error(error);
    next(error);
  }
});

// @route           POST /api/ideas
// @description     Create new idea
// @access           Public
router.post("/", protect, async (req, res, next) => {
  try {
    const { title, summary, description, tags } = req.body || {};
    if (!title?.trim() || !summary?.trim() || !description?.trim()) {
      res.status(400);
      throw new Error("Invalid data is provided!!!");
    }
    const newIdea = new Idea({
      user: req.user.id,
      title,
      summary,
      description,
      tags:
        typeof tags === "string"
          ? tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : Array.isArray(tags)
          ? tags
          : [],
    });
    const savedIdea = await newIdea.save();
    res.status(201).json(savedIdea);
  } catch (error) {
    next(error);
  }
});

// @route           DELETE /api/ideas/:id
// @description     Delete single idea
// @access           Public
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }
    const idea = await Idea.findById(id);
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }

    // Check if user owns the ida
    if (!idea.user.equals(req.user._id)) {
      res.status(403);
      throw new Error("Not authorized to delete this idea");
    }

    await idea.deleteOne();

    res.json({ message: "Idea deleted successfully" });
  } catch (error) {
    console.error(error);
    next(error);
  }
});

// @route           PUT /api/ideas/:id
// @description     Update single idea
// @access           Public
router.put("/:id", protect, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }

    const idea = await Idea.findById(id);
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found!!!");
    }

    // Check if user owns the ida
    if (!idea.user.equals(req.user._id)) {
      res.status(403);
      throw new Error("Not authorized to update this idea");
    }

    const { title, summary, description, tags } = req.body || {};
    if (!title?.trim() || !summary?.trim() || !description?.trim()) {
      res.status(400);
      throw new Error("Invalid data is provided!!!");
    }

    idea.title = title;
    idea.summary = summary;
    idea.description = description;
    idea.tags = Array.isArray(tags)
      ? tags
      : typeof tags === "string"
      ? tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      : [];

    const updatedIdea = await idea.save();
    res.status(201).json(updatedIdea);
  } catch (error) {
    console.log(error);
    next(error);
  }
});

export default router;
