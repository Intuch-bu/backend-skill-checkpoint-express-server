import express from "express";
import connectionPool from "./utils/db.mjs";
import questionRouter from "./routes/questions.mjs";
import answerRouter from "./routes/answers.mjs";

const app = express();
const port = 4000;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await connectionPool.query("SELECT NOW() AS current_time");
    return res.json({
      message: "Database connection successful! 🚀",
      serverTime: result.rows[0].current_time,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database connection failed! ❌",
      error: error.message,
    });
  }
});

app.use("/questions", questionRouter);
app.use("/answers", answerRouter);

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
