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
  const { page = "1", limit = "10", search = "", status } = req.query;

  const tasks = await prisma.task.findMany({
    where: {
      userId: req.user.userId,
      title: {
        contains: search as string,
      },
      ...(status && {
        completed: status === "true",
      }),
    },
    skip: (Number(page) - 1) * Number(limit),
    take: Number(limit),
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

// UPDATE TASK
router.patch("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const id = req.params.id as string;
  const { title } = req.body;

  const task = await prisma.task.update({
    where: { id },
    data: { title },
  });

  res.json(task);
});

// GET SINGLE TASK
router.get("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const id = req.params.id as string;

  const task = await prisma.task.findUnique({
    where: { id },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

// TOGGLE TASK
router.patch("/:id/toggle", authMiddleware, async (req: AuthRequest, res) => {
  const id = req.params.id as string;

  const task = await prisma.task.findUnique({
    where: { id },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updated = await prisma.task.update({
    where: { id },
    data: {
      completed: !task.completed,
    },
  });

  res.json(updated);
});

export default router;