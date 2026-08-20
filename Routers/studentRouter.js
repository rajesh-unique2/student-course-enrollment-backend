const express = require('express')
const router = express.Router()
const {addStudent,getIndividualStudent,getAllStudent,deleteStudent,updateStudent} = require('../Controllers/students')
const {inputCheck} = require('../Middleware/inputValidation')

router.post('/addstudent',inputCheck,addStudent)
router.get('/getstudent/:id',getIndividualStudent)
router.get('/getallstudent',getAllStudent)
router.put('/updatestudent/:id',inputCheck,updateStudent)
router.delete('/deletestudent/:id',deleteStudent)

module.exports = router