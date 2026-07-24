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

questionRouter.get("/search", async (req, res) => {
    const { title, category } = req.query;
    if (!title && !category) {
        return res.status(400).json({ message: "Invalid search parameters." });
    }
    try {
        let query = "SELECT * FROM questions WHERE 1=1";
        let values = [];
        if (title) {
            values.push(`%${title}%`);
            query += ` AND title ILIKE $${values.length}`;
        }
        if (category) {
            values.push(category);
            query += ` AND category = $${values.length}`;
        }
        const result = await connectionPool.query(query, values);
        return res.status(200).json({ data: result.rows });
    } catch (err) {
        return res.status(500).json({ message: "Unable to fetch a question." });
    }
});

questionRouter.get("/:questionId", async (req, res) => {
    const questionId = req.params.questionId;
    try {
        const result = await connectionPool.query(
            "SELECT * FROM questions WHERE id = $1",
            [questionId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        return res.status(200).json({ data: result.rows[0] });
    } catch (err) {
        return res.status(500).json({ message: "Unable to fetch questions." });
    }
});

questionRouter.put("/:questionId", async (req, res) => {
    const questionId = req.params.questionId;
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
        return res.status(400).json({ message: "Invalid request data." });
    }
    try {
        const result = await connectionPool.query(
            `UPDATE questions SET title = $1, description = $2, category = $3 WHERE id = $4 RETURNING *`,
            [title, description, category, questionId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        return res.status(200).json({ message: "Question updated successfully." });
    } catch (err) {
        return res.status(500).json({ message: "Unable to fetch questions." });
    }
});

questionRouter.delete("/:questionId", async (req, res) => {
    const questionId = req.params.questionId;
    try {
        const result = await connectionPool.query(
            "DELETE FROM questions WHERE id = $1 RETURNING *",
            [questionId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        return res.status(200).json({ message: "Question post has been deleted successfully." });
    } catch (err) {
        return res.status(500).json({ message: "Unable to delete question." });
    }
});

questionRouter.post("/:questionId/answers", async (req, res) => {
    const questionId = req.params.questionId;
    const { content } = req.body;

    if (!content) {
        return res.status(400).json({ message: "Invalid request data." });
    }

    try {
        const checkQ = await connectionPool.query("SELECT id FROM questions WHERE id = $1", [questionId]);
        if (checkQ.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }

        await connectionPool.query(
            "INSERT INTO answers (question_id, content) VALUES ($1, $2)",
            [questionId, content]
        );
        return res.status(201).json({ message: "Answer created successfully." });
    } catch (err) {
        return res.status(500).json({ message: "Unable to create answers." });
    }
});

questionRouter.get("/:questionId/answers", async (req, res) => {
    const questionId = req.params.questionId;
    try {
        const checkQ = await connectionPool.query("SELECT id FROM questions WHERE id = $1", [questionId]);
        if (checkQ.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        const result = await connectionPool.query(
            "SELECT id, content FROM answers WHERE question_id = $1",
            [questionId]
        );
        return res.status(200).json({ data: result.rows });
    } catch (err) {
        return res.status(500).json({ message: "Unable to fetch answers." });
    }
});

questionRouter.delete("/:questionId/answers", async (req, res) => {
    const questionId = req.params.questionId;
    try {
        const checkQ = await connectionPool.query("SELECT id FROM questions WHERE id = $1", [questionId]);
        if (checkQ.rows.length === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        await connectionPool.query("DELETE FROM answers WHERE question_id = $1", [questionId]);
        return res.status(200).json({ message: "All answers for the question have been deleted successfully." });
    } catch (err) {
        return res.status(500).json({ message: "Unable to delete answers." });
    }
});

export default questionRouter;