
// Full Name: Jenelle M. Sabal
// Section: IV-BSIT C
// Activity: ELEC 3 - N6 Middleware and API Testing
// Date: December 3, 2026

const express = require("express");

const app = express();
const PORT = 8000;

// Middleware to read JSON request bodies
app.use(express.json());

// Custom Logger Middleware
// Logs the HTTP method, URL, and date/time of every request.
const loggerMiddleware = (req, res, next) => {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.originalUrl}`);

    next();
};

// JSON Middleware
// Sets the Content-Type header for all API responses.
const jsonMiddleware = (req, res, next) => {
    res.setHeader("Content-Type", "application/json");
    next();
};

// Register the custom middleware
app.use(loggerMiddleware);
app.use("/api", jsonMiddleware);

// Sample student data
let students = [
    { id: 1, name: "Jenelle Sabal", course: "BSIT" },
    { id: 2, name: "Alina Viray", course: "BSCS" },
    { id: 3, name: "Jean Gamba", course: "BSIT" }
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
    console.log(`N6 Students API is running at http://localhost:${PORT}`);
    console.log("Created by Jenelle M. Sabal - IV-BSIT C");
});
