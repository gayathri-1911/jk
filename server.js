const express = require('express');
const app = express();
app.use(express.json());

let students = [
    {id:1, name:"laxmi", mobileno:8978735498, address:"nungambakkam", age:20},
    {id:2, name:"B", mobileno:7873547890, address:"", age:25}
];

// GET all students
app.get('/students', (req, res) => {
    res.json(students);
});

// GET student by id
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    student ? res.json(student) : res.status(404).json({message:"Student not found"});
});

// ADD student (ID auto-generated)
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        ...req.body
    };
    students.push(newStudent);
    res.json(newStudent);
});

// UPDATE student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (student) {
        Object.assign(student, req.body);
        res.json(student);
    } else {
        res.status(404).json({message:"Student not found"});
    }
});

// DELETE student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);
    res.json({message:"Student deleted"});
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
