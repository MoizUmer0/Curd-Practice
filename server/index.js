const express = require("express")
const cors = require("cors")
const UserRouter = require("./route/user")
const {connectMongoDB} = require("./connection")
const app =express()
app.use(cors())
app.use(express.json())

const Port = 8000

connectMongoDB('mongodb://127.0.0.1:27017/curd-app')
.then(()=>console.log("MongoDB Started"))


app.use('/user',UserRouter)


app.listen(Port,()=>console.log(`Server Started at Port: ${Port}`))