// import modules
const express = require("express")
const dotenv = require("dotenv")
const taskRouter = require("./routers/tasksRouter")

// configure
const app = express()
dotenv.config()

// Middleware
app.use(express.json())
app.use("/api/tasks", taskRouter)


// create server
const PORT = process.env.PORT || 8000
app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`)
})