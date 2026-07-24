import { Router } from "express";
import connectionPool from "../utils/db.mjs";
const questionRouter = Router();

questionRouter.post("/", async (req, res) => {
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
        return res.status(400).json({ message: "Invalid request data." });
    }
    try {
        await connectionPool.query(
            `INSERT INTO questions (title, description, category) VALUES ($1, $2, $3)`,
            [title, description, category]
        );
        return res.status(201).json({ message: "Question created successfully." });
    } catch (err) {
        return res.status(500).json({ message: "Unable to create question." });
    }
});

questionRouter.get("/", async (req, res) => {
    try {
        const result = await connectionPool.query("SELECT * FROM questions");
        return res.status(200).json({ data: result.rows });
    } catch (err) {
        return res.status(500).json({ message: "Unable to fetch questions." });
    }
});

export default questionRouter;