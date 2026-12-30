const express = require("express");

const app = express();

app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Welcome to my first Backend Server!");
// });

// app.get("/students", (req, res) => {
//     res.json({
//         id: 1,
//         name: "Jolie",
//         age: 23,
//         course: "Information Technology"
//     });
// });

// app.get("/students", (req, res) => {
//     res.json({
//         students
//     })
// })

// app.post("/students", (req, res) => {
//     const studentData = req.body;

//     res.status(201).json({
//         message: "Student created successfully",
//         studentData
//     })
// })

// app.get("/students", (req, res) => {
//     const course = req.query.course;

//     res.json({
//         message: `Searching students from ${course} course`,
//         course
//     });
// });

// app.get("/students/999", (req, res) => {
//     res.status(404).json({
//         message: "Student not found"
//     });
// });

// app.get("/students/:id", (req, res) => {
//     const studentId = req.params.id;

//     res.json({
//         studentId: studentId,
//         message: `You requested student ${studentId}`
//     });
// });

// app.get("/students/:id", (req, res) => {
//     const studentId = req.params.id;
//     const course = req.query.course;
//     const year = req.query.year;

//     res.json({
//         studentId,
//         course,
//         year
//     });
// });

// app.get("/about", (req, res) => {
//     res.send("This is my first Node.js API.");
// });

// // import add function from 'calculate' file as 'add'
// const add = require("./calculate");

// // call add function
// const result = add(5, 3);

// console.log(result);


// const student = require("./student");

// const studentInfo = student.getStudentInfo();
// const studentAge = student.getStudentAge();

// console.log("Student Name: " + studentInfo.name);
// console.log("Course: " + studentInfo.course);
// console.log("Age: " + studentAge);


// app.get("/students/:id", (req, res) => {
//     const studentId = Number(req.params.id);

//     const student = students.find((student) => {
//         return student.id === studentId;
//     })

//     if (student === undefined) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     res.json({ student });
// });

const students = [
    { id: 1, name: "John" },
    { id: 2, name: "Mary" },
    { id: 3, name: "Jolie" }
];

// app.put("/students/:id", (req, res) => {
//     const studentId = Number(req.params.id);
//     const studentName = req.body.name;

//     const index = students.findIndex((student) => {
//         return student.id === studentId;
//     })
    
//     if (index === -1){
//         return res.status(404).json({
//             message:"Student not found"
//         })
//     }

//     students[index].name = studentName;

//     res.status(200).json({
//         student: students[index]
//     })
// })

// app.delete("/students/:id", (req, res) => {
//     const studentId = Number(req.params.id);

//     const index = students.findIndex((student) => {
//         return student.id === studentId;
//     })

//     // const index = students.findIndex(
//     //     student => student.id === studentId;
//     // )

//     if (index === -1) {
//         return res.status(404).json({
//             message: "Student not found",
//         })
//     }

//     const deletedStudent = students.splice(index, 1);

//     return res.status(200).json({
//         message: "Student deleted sucessfully",
//         student: deletedStudent[0]
//     })
// })

// app.post("/students", (req, res) => {
//     const studentData = req.body;
//     // const newId = Math.max(...students.map(student => student.id)) + 1;

//     const maxId = students.length === 0
//     ? 0
//     : Math.max(...students.map(student => student.id));

//     const newId = maxId + 1;

//     const newStudent = {
//         id: newId,
//         // studentData,
//         // ... will extract the value of studentData
//         ...studentData
//     }

//     students.push({newStudent})

//     res.status(201).json({
//         message: "Student created successfully",
//         student: newStudent
//     })
// })

app.post("/students", (req, res) => {
    const studentData = req.body;

    const maxId = students.length === 0
    ? 0
    : Math.max(...students.map(student => student.id))

    const newId = maxId + 1;

    const newStudent = {
        ...studentData,
        // id later to avoid user provided id cover the system-generated id
        id: newId,
    }

    // not using {} to avoid being wrapped
    students.push(newStudent);

    return res.status(201).json({
        message: "Student created successfully",
        student: newStudent
    })
})

app.get("/students", (req, res) => {
    return res.json(students);
})

app.get("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    const student = students.find((student) => {
        return student.id === studentId;
    })

    if (student === undefined) {
        return res.status(404).json({
            message: "Student not found",
        })
    }

    return res.status(200).json({
        message: "Student data retrieved by ID",
        student: student
    });
})

app.put("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const newName = req.body.name;

    const index = students.findIndex((student) => {
        return student.id === studentId;
    })
    
    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    students[index].name = newName;

    return res.status(200).json({
        message: "Student data updated",
        student: students[index]
    })
})

app.delete("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const index = students.findIndex((student) => {
        return student.id === studentId;
    })

    if (index === -1){
        return res.status(404).json({
            message: "Student not found"
        })
    }

    const deletedStudent = students.splice(index, 1);

    return res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    })
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});