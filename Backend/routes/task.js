import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// ✅ Get tasks
router.get("/", authMiddleware, async (req, res) => {
  const tasks = await Task.find()
    .populate("assignedTo", "name email")
    .populate("projectId", "name");

  res.json(tasks);
});

// ✅ Create task
router.post("/", authMiddleware, async (req, res) => {
  const { title, projectId, assignedTo, dueDate } = req.body;

  const task = await Task.create({
    title,
    projectId,
    assignedTo: assignedTo
      ? new mongoose.Types.ObjectId(assignedTo)
      : undefined,
    dueDate,
  });

  res.json(task);
});

// ✅ Delete task
router.delete("/:id", authMiddleware, adminOnly, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

export default router;