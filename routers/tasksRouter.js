const express = require("express")
const router = express.Router()
const generateId = require("../utils/idGenerator")


let tasks = [];


// create task
router.post("/", (req, res) => {

    // collect data from req body
    const { title, description } = req.body


    // check for empty fields
    if (!title || !description) {
        return res.status(400).send({ message: "all fields are required" })
    }

    // create the new task
    const newTask = {
        id: generateId(),
        title,
        description,
        status: "pending"
    }

    tasks.push(newTask)

    // send response
    return res.status(201).json({ message: "Task created successfully", newTask })

})


// get all tasks
router.get('/', (req, res) => {
    if (tasks.length === 0) {
        return res.status(404).send({ message: 'Task empty' })
    }

    return res.status(200).send({
        message: 'All tasks retrieved',
        tasks
    })
})


// get a task
router.get('/:id', (req, res) => {
    // get task id
    const id = req.params.id

    // check if task exist
    const task = tasks.find(task => task.id === Number(id))

    // if task does not exist, return a res
    if (!task) {
        return res.status(404).send({ message: 'Task not found' })
    }

    // return task
    return res.status(200).json({ message: 'Task retrieved', task })

})


// Update task
router.patch('/:id', (req, res) => {
    // get the task id
    const id = req.params.id

    // collect data from req body
    const { title, description, status } = req.body


    // check if task exist
    const task = tasks.find(task => task.id === Number(id))

    // if task does not exist return res
    if (!task) {
        return res.status(404).send({ message: 'Task not found' })
    }

    // update task
    const newTaskList = tasks.map(task => {
        if (task.id === Number(id)) {
            task = {
                description: description ?? task.description,
                title: title ?? task.title,
                status: status ?? task.status
            }
        }

        return task
    })


    tasks = newTaskList

    // send response
    return res.status(200).json({ message: 'Task updated successfully', newTaskList })
})


// Delete task
router.delete("/:id", (req, res) => {
    // get task id
    const id = req.params.id

    // check if task exist
    const isTaskExist = tasks.find(task => task.id === Number(id))

    // if task does not exist, reject request
    if (!isTaskExist) {
        return res.status(404).send({ message: "Task not found" })
    }

    // find and delete task
    const newTaskList = tasks.filter(task => task.id != Number(id))
    tasks = newTaskList

    // send a response
    return res.status(200).json({ message: "Task deleted", tasks })
})




module.exports = router