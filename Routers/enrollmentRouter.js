const express = require('express')
const { getEnrollment, getEnrollments, createEnrollment, updateEnrollment, deleteEnroll } = require('../Controllers/enrollments')
const router = express.Router()

router.get('/getenrollment/:id',getEnrollment)
router.get('/getenrollments',getEnrollments)
router.post('/createenrollment',createEnrollment)
router.put('/updateenrollment/:id',updateEnrollment)
router.delete('/deleteenrollment/:id',deleteEnroll)

module.exports = router