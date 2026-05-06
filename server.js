
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json())
let students = [];

app.post("/students", (req, res) => {
  const { id, name, marks } = req.body;
  if (!name || marks < 0) {
    return res.status(400).json({
      message: "Name is required & marks should be greater than zero",
    });
  }
  const existingStudent = students.find(
  (student) => student.id === id
);
  if (existingStudent) {
    return res.status(409).json({
      message: "Student with this ID already exists",
    });
  }
  const newStudent = {
    id,
    name,
    marks,
  };
  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });



  app.get("/students", (req, res) => {
  res.status(200).json(students);
  });
  


  app.put("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find(
    (student) => student.id === studentId
  );
  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }
  const { name, marks } = req.body;
  
  if (!name || marks < 0) {
    return res.status(400).json({
      message: "Name is required & marks should be greater than zero",
    });
  }
  student.name = name;
  student.marks = marks;

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
  });


 app.delete("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const studentIndex = students.findIndex(
    (student) => student.id === studentId
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }
  students.splice(studentIndex, 1);
  res.status(200).json({
    message: "Student deleted successfully",
  });
});  
});

 app.listen(PORT, ()=>{
    console.log(`server is running on the port ${PORT}`);
});

