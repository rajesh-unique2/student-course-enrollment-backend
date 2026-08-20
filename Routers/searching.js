const express = require('express')
const {filterEnrollmentByDate,searchCourseEnrolledByaStudent,searchSameEnrollmentBasedonCourse} = require('../Controllers/searching')
const router = express.Router()

router.get('/filterenroll',filterEnrollmentByDate)
router.get('/searchcourse',searchCourseEnrolledByaStudent)
router.get('/samecourseenroll',searchSameEnrollmentBasedonCourse)

module.exports = router