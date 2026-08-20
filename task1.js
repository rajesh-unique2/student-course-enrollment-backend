const express = require('express')
const cors = require('cors')
const studentRouter = require('./Routers/studentRouter')
const courseRouter = require('./Routers/courseRouter')
const enrollmentRouter = require('./Routers/enrollmentRouter')
const searchRouter = require('./Routers/searching')
const app = express()

app.use(express.json())
app.use(cors({
    origin:'*',
    methods:['GET','POST','PUT','DELETE']
}))
app.use('/api/auth',studentRouter)
app.use('/api/courses',courseRouter)
app.use('/api/enrollments',enrollmentRouter)
app.use('/api/search',searchRouter)

app.listen(3000,()=>{
    console.log("Mysql is running")
})