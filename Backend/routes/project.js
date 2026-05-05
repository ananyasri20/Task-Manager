import express from "express";
import Project from "../models/Project.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Create project
router.post("/", authMiddleware, async (req, res) => {
  const project = await Project.create({
    name: req.body.name,
    createdBy: req.user.id,
  });

  res.json(project);
});

// Get projects
router.get("/", authMiddleware, async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

export default router;