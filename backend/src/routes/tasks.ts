import express from "express";
import prisma from "../prisma";
import authMiddleware, { AuthRequest } from "../middleware/auth";

const router = express.Router();

// CREATE TASK
router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { title } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      userId: req.user.userId,
    },
  });

  res.json(task);
});

// GET ALL TASKS
router.get("/", authMiddleware, async (req: AuthRequest, res) => {
  const tasks = await prisma.task.findMany({
    where: {
      userId: req.user.userId,
    },
  });

  res.json(tasks);
});

// DELETE TASK
router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {

  const id = req.params.id as string;

  await prisma.task.delete({
    where: { id },
  });

  res.json({ message: "Task deleted" });
});

export default router;