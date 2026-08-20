const db = require('../Config/configuration')

const searchSameEnrollmentBasedonCourse = async (req,res)=>{
    let course = String(req.query.course)
    if(!course)
        return res.status(400).json({message:"Enter Course"})
    try{
         let findQuery = 'select e.enroll_id,s.stu_id,s.name as student_name,s.email,c.c_id,c.c_name as course_name from enrollments e join students s on e.stu_id = s.stu_id join courses c on e.c_id = c.c_id where e.c_id = ?'
         let findValue = [course]
         let [courses] = await db.execute(findQuery,findValue)
         if(!courses.length)
            return res.status(404).json({message:"No enrollment available for the course"})
        return res.status(200).json({message:"Enrollments Available",courses : courses})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error",error:err.message})
    }
}

const searchCourseEnrolledByaStudent = async (req,res)=>{
    let stu_id = Number(req.query.stu_id)
    if(!stu_id)
        return res.status(400).json({message:"Invalid Student Id"})
    try{
        let findStudent = 'select * from students where stu_id = ?'
        let findValue = [stu_id]
        let searchQuery = 'select e.enroll_id,s.stu_id,c.c_id,c.c_name,c.credits,c.description from enrollments e join students s on e.stu_id = s.stu_id join courses c on e.c_id = c.c_id where s.stu_id = ?'
        let [ifExist] = await db.execute(findStudent,findValue)
        if(!ifExist.length)
            return res.status(401).json({message:"No student Exist for the given student id"})
        let [course] = await db.execute(searchQuery,findValue)
        if(!course.length)
            return res.status(404).json({message:"No Course Enrolled"})
        return res.status(200).json({message:"Course Enrolled By Student ",course})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const filterEnrollmentByDate = async (req,res)=>{
    let date = req.query.date
    if(!date)
        return res.status(404).json({message:"Invalid Input"})
    try{
        let findQuery = 'select * from enrollments where enroll_date = ?'
        let findValue = [date]
        let [enrollment] = await db.execute(findQuery,findValue)
        if(!enrollment)
            return res.status(404).json({message:"No enrollment avilable.Check Date(Ex:2026-08-17)"})
        return res.status(200).json({message:"Available Enrollments",enrollment})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

module.exports = {searchSameEnrollmentBasedonCourse, searchCourseEnrolledByaStudent,filterEnrollmentByDate}