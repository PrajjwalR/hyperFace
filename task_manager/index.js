const express = require('express'); 
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

let tasks = []
let idCounter = 1

// Add Task

app.post("/task", (req, res) => {
    const { title, description, dueDate } = req.body;

    // Title is mendatory here
    if (!title) {
        return req.status(400).json({ error: "Title is required" });
    }

    const newTask = {
        id: idCounter++,
        title,
        description: description || "",
        dueDate: dueDate || null,
        status: "Pending, have to complete"
    }
    
    tasks.push(newTask);
    req.status(201).json(newTask)
})

// Get the tasks

app.get("/tasks", (req, res) => {
    let { filter, sort, search } = req.query;
    let result = [...tasks];

    // Filter
    if (filter === "Pending") {
        result = result.filter((t) => t.status === "Pending")
    } else if (filter === "Completed") {
        result = result.filter((t) => t.status = "Completed")
    }

    // Search
    if (search) {
        result = result.filter((t) => {
            t.title.toLowerCase().includes(search.toLowerCase())
        })
    }

    // sorting
    if (sort === "dueDate") {
        result.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    }

    res.json(result)
})


// Update task 

app.put("/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { title, description, dueDate, status } = req.body
    
    const task = tasks.find((t) => t.id === parseInt(id));
    
    // In case task is not found 
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    if (description !== undefined) {
        task.description = description
    }
    if (dueDate !== undefined) {
        task.dueDate = dueDate
    }
    if (status !== undefined) {
        task.status = status
    }
    
    req.json(task)    
})

// delete task

app.delete("/tasks/:id", (req, res) => {
    const { id } = req.params
    const index = tasks.findIndex((t) => t.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ error: "Task not found" });
    }
    tasks.splice(index, 1);
    req.json({message: "Task deleted successfully"})
})


const PORT = 8000;
app.listen(PORT, ()=> console.log("Server is on 8000")) 