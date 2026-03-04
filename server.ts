import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("courses.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    instructor TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    category TEXT,
    rating REAL,
    students INTEGER
  );

  CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_email TEXT NOT NULL,
    course_id INTEGER NOT NULL,
    enrolled_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses (id)
  );
`);

// Seed data if empty
const courseCount = db.prepare("SELECT COUNT(*) as count FROM courses").get() as { count: number };
if (courseCount.count === 0) {
  const insert = db.prepare("INSERT INTO courses (title, instructor, description, price, image, category, rating, students) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  insert.run("Calculus I: The Foundation", "Dr. Alan Turing", "Master limits, derivatives, and integrals with real-world applications.", 89.99, "https://picsum.photos/seed/math1/800/600", "Mathematics", 4.9, 1250);
  insert.run("Linear Algebra for Machine Learning", "Prof. Ada Lovelace", "Understand vectors, matrices, and eigenvalues for modern AI.", 49.99, "https://picsum.photos/seed/math2/800/600", "Data Science", 4.8, 3400);
  insert.run("Discrete Mathematics", "Dr. John von Neumann", "Logic, set theory, and graph theory for computer scientists.", 129.99, "https://picsum.photos/seed/math3/800/600", "Computer Science", 4.7, 8900);
  insert.run("Statistics & Probability", "Dr. Katherine Johnson", "Master data analysis and predictive modeling from scratch.", 59.99, "https://picsum.photos/seed/math4/800/600", "Statistics", 4.6, 2100);
  insert.run("Number Theory & Cryptography", "Dr. Emmy Noether", "The secrets of prime numbers and modern encryption systems.", 79.99, "https://picsum.photos/seed/math5/800/600", "Mathematics", 4.9, 5600);
  insert.run("Abstract Algebra", "Dr. Leonhard Euler", "Groups, rings, and fields explained with clarity and depth.", 39.99, "https://picsum.photos/seed/math6/800/600", "Mathematics", 4.8, 4200);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/courses", (req, res) => {
    const courses = db.prepare("SELECT * FROM courses").all();
    res.json(courses);
  });

  app.get("/api/courses/:id", (req, res) => {
    const course = db.prepare("SELECT * FROM courses WHERE id = ?").get(req.params.id);
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ error: "Course not found" });
    }
  });

  app.post("/api/enroll", (req, res) => {
    const { email, courseId } = req.body;
    if (!email || !courseId) {
      return res.status(400).json({ error: "Email and courseId are required" });
    }
    
    // Check if already enrolled
    const existing = db.prepare("SELECT * FROM enrollments WHERE user_email = ? AND course_id = ?").get(email, courseId);
    if (existing) {
      return res.status(400).json({ error: "Already enrolled" });
    }

    const info = db.prepare("INSERT INTO enrollments (user_email, course_id) VALUES (?, ?)").run(email, courseId);
    res.json({ success: true, enrollmentId: info.lastInsertRowid });
  });

  app.get("/api/my-courses", (req, res) => {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "Email required" });
    
    const courses = db.prepare(`
      SELECT c.* FROM courses c
      JOIN enrollments e ON c.id = e.course_id
      WHERE e.user_email = ?
    `).all(email);
    res.json(courses);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
