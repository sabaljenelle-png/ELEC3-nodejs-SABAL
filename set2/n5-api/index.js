// Full Name: Jenelle M. Sabal
// Section: IV-BSIT C
// Activity: ELEC 3 - N5 REST-style API
// Date: November 29, 2026

// Import Express
const express = require("express");

// Create Express application
const app = express();

// Port number
const PORT = 8000;

// Middleware to read JSON request bodies
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSCS" },
    { id: 3, name: "Pedro Reyes", course: "BSIT" }
];

// GET - Display all students
app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

// GET - Display one student by ID
app.get("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
});

// POST - Add a new student
app.post("/api/students", (req, res) => {
    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// PUT - Update an existing student
app.put("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.status(200).json(student);
});

// DELETE - Remove a student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`N5 Students API is running at http://localhost:${PORT}`);
    console.log("Created by Jenelle M. Sabal - IV-BSIT C");
});