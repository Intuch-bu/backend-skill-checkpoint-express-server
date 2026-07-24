import { Router } from "express";
import connectionPool from "../utils/db.mjs";

const answerRouter = Router();

// GET /answers (ดึงคำตอบทั้งหมดแบบง่ายๆ)
answerRouter.get("/", async (req, res) => {
  try {
    const result = await connectionPool.query("SELECT * FROM answers");
    return res.status(200).json({ data: result.rows });
  } catch (err) {
    return res.status(500).json({ message: "Unable to fetch answers." });
  }
});

export default answerRouter;
