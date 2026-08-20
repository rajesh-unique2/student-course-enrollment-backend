const express = require('express')
const router = express.Router()
const {addCourse,getCourse,updateCourse,deleteCourse, getCourses} = require('../Controllers/courses')
const {courseCheck} = require('../Middleware/inputValidation')

router.get('/getcourse/:id',getCourse)
router.get('/getcourses',getCourses)
router.post('/addcourse',courseCheck,addCourse)
router.put('/updatecourse/:id',courseCheck,updateCourse)
router.delete('/deletecourse/:id',deleteCourse)

module.exports = router