const pool = require("./config/db");
const express = require("express");

const app = express();

app.use(express.json());

const students = [
    { id: 1, name: "John" },
    { id: 2, name: "Mary" },
    { id: 3, name: "Jolie" }
];

app.get("/students", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM students");
        
        return res.status(200).json(result.rows);

    } catch (error) {
        console.error("Error fetching students: " + error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
})

app.get("/students/:id", async(req, res) => {
    try {
        const studentId = Number(req.params.id);

        const result = await pool.query(
            "SELECT * FROM students WHERE id = $1",
            [studentId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(result.rows);

    } catch (error) {
        console.error("Error fetching student: ", error.message);

        return res.status(500).json({
            message: "Internal server error"
        });
        
    }
})

app.post("/students", async (req, res) => {
    try {
        const {name, course} = req.body;
        const result = await pool.query(
            // mention what columns to be inserted (name, course)
            // RETURNING * return the added row
            "INSERT INTO students (name, course) VALUES ($1, $2) RETURNING *",
            [name, course]
        );

        return res.status(201).json({
            message: "Student created successfully",
            // latest created record is always at index [0]
            student: result.rows[0]
        });

    } catch (error) {
        console.error("Error creating student: ", error.message)

        return res.status(500).json({
            message: "Internal server error"
        });
    }
})

// app.get("/students/:id", (req, res) => {
//     const studentId = Number(req.params.id);

//     const student = students.find((student) => {
//         return student.id === studentId;
//     })

//     if (student === undefined) {
//         return res.status(404).json({
//             message: "Student not found",
//         })
//     }

//     return res.status(200).json({
//         message: "Student data retrieved by ID",
//         student: student
//     });
// })

// app.post("/students", (req, res) => {
//     const studentData = req.body;

//     const maxId = students.length === 0
//     ? 0
//     : Math.max(...students.map(student => student.id));

//     const newId = maxId + 1;

//     const newStudent = {
//         ...studentData,
//         // id later to avoid user provided id cover the system-generated id
//         id: newId,
//     };

//     // not using {} to avoid being wrapped
//     students.push(newStudent);

//     return res.status(201).json({
//         message: "Student created successfully",
//         student: newStudent
//     })
// })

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