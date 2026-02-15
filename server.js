const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1111",
  database: "exam_system",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed: " + err.stack);
    return;
  }
  console.log("Connected to MariaDB as ID " + db.threadId);
});

app.post("/api/exams", (req, res) => {
  const { subject, marks } = req.body;
  const query = "INSERT INTO exams (subject_name, total_marks) VALUES (?, ?)";

  db.query(query, [subject, marks], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res
      .status(201)
      .json({ message: "Exam created successfully!", id: result.insertId });
  });
});

app.get("/api/exams", (req, res) => {
  db.query("SELECT * FROM exams ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.delete("/api/exams/:id", (req, res) => {
  db.query("DELETE FROM exams WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Exam deleted successfully" });
  });
});

app.put("/api/exams/:id", (req, res) => {
  const { subject, marks } = req.body;
  db.query(
    "UPDATE exams SET subject_name = ?, total_marks = ? WHERE id = ?",
    [subject, marks, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Exam updated successfully" });
    },
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));
