
const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3001;


// Temporary notes storage
let notes = [
  {
    id: 1,
    title: "Learn Node.js",
    content: "Understand backend development",
  },
  {
    id: 2,
    title: "Learn Express",
    content: "Build REST APIs",
  },
];


// Middleware 1: Parse JSON requests
app.use(express.json());

// Middleware 2: Request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Middleware 3: Enable CORS
app.use(cors());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Notes API!");
});

// Health check route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running successfully",
  });
});


// GET: Get all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST: Create a new note
app.post("/api/notes", (req, res) => {
  const newNote = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

// PUT: Update an existing note
app.put("/api/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);

  const note = notes.find((n) => n.id === noteId);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  note.title = req.body.title;
  note.content = req.body.content;

  res.json(note);
});

// DELETE: Delete a note
app.delete("/api/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);

  const noteExists = notes.some((n) => n.id === noteId);

  if (!noteExists) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes = notes.filter((n) => n.id !== noteId);

  res.json({
    message: "Note deleted successfully",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
