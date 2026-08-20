const db = require('../Config/configuration')

const createEnrollment = async (req,res)=>{
    let {student_id,course_id,enroll_date} = req.body
    if(!student_id || !course_id)
        return res.status(404).json({message:"Invalid Input"})
    try{
        let findStudent = 'select * from students where stu_id = ?'
        let findCourse = 'select * from courses where c_id = ?'
        let newEnrollQuery,newEnrollValue
        if(enroll_date){
            newEnrollQuery = 'insert into enrollments (stu_id,c_id,enroll_date) values (?, ?, ?)'
            newEnrollValue = [student_id,course_id,enroll_date]
        }
        else{
            newEnrollQuery = 'insert into enrollments (stu_id,c_id) values (?, ?)'
            newEnrollValue = [student_id,course_id]
        }
        let [student] = await db.execute(findStudent,[student_id])
        let [course] = await db.execute(findCourse,[course_id])
        if(!student.length)
            return res.status(404).json({message:"No student record available"})
        if(!course.length)
            return res.status(404).json({message:"No course available"})
        let [newEnrollment] = await db.execute(newEnrollQuery,newEnrollValue)
        if(!newEnrollment.insertId)
            return res.status(404).json({message:"Enrollment Failed"})
        return res.status(201).json({message:"Enrollment Created"})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const getEnrollments = async(req,res)=>{
    try{
        let findQuery = 'select e.enroll_id,e.stu_id,s.name as student_name,e.c_id ,c.c_name as course_name,e.enroll_date from enrollments e join students s on e.stu_id = s.stu_id join courses c on e.e_id = c.c_id'
        let [enrollments] = await db.execute(findQuery)
        if(!enrollments)
            return res.status(404).json({message:"There is no enrollment available"})
        return res.status(200).json({message:"Availabel Enrollments",enrollments})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const getEnrollment = async(req,res)=>{
    let enroll_id = req.params.enroll_id
    if(!enroll_id)
        return res.status(404).json({message:"Invalid Input"})
    try{  
        let findQuery = 'select e.enroll_id,e.stu_id,s.name as student_name,e.c_id ,c.c_name as course_name,e.enroll_date from enrollments e join students s on e.stu_id = s.stu_id join courses c on e.e_id = c.c_id where e.enroll_id = ?'
        let findValue = [enroll_id]
        let [enrollments] = await db.execute(findQuery,findValue)
        if(!enrollments)
            return res.status(404).json({message:"There is no Enrollment available"})
        return res.status(200).json({message:"Available Enrollment",enrollments})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const updateEnrollment = async (req,res)=>{
    let enroll_id = req.params.enroll_id
    let {student_id,course_id,enroll_date} = req.body
    try{
        let findEnroll = 'select * from enrollments where enroll_id = ?'
        let findStudent = 'select * from students where stu_id = ?'
        let findCourse = 'select * from courses where c_id = ?'
        let [isEnroll] = await db.execute(findEnroll,[enroll_id])
        let [isStudent] = await db.execute(findStudent,[student_id])
        let [isCourse] = await db.execute(findCourse,[course_id])
        if(!isEnroll.length)
            return res.status(404).json({message:"There is no enrollment available for the the enroll id"})
        if(!isStudent.length)
            return res.status(404).json({message:"No student is availble for the given student id"})
        if(!isCourse.length)
            return res.status(404).json({message:"No course available for the given course id"})
        let updateQuery = 'update table enrollments set stu_id = ?,c_id = ?,enroll_date = ? where enroll_id = ?'
        let updateValue = [student_id,course_id,enroll_date,enroll_id]
        let [updateEnrollment] = await db.execute(updateQuery,updateValue)
        if(updateEnrollment.affectedRows == 0)
            return res.status(404).json({message:"Enrollment update failed"})
        return res.status(200).json({message:"Update Successfull"}) 

    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const deleteEnroll = async (req,res)=>{
    let enroll_id = req.params.enroll_id
    if(!enroll_id)
        return res.status(404).json({message:"Invalid Delete"})
    try{
        let findQuery = 'select * from enrollments where enroll_id = ?'
        let findValue = [enroll_id]
        let deleteQuery = 'delete from enrollment where enroll_id = ?'
        let [find] = await db.execute(findQuery,findValue)
        if(!find.length)
            return res.status(404).json({message:"No enrollment available"})
        let [delte] = await db.execute(deleteQuery,findValue)
        if(delte.affectedRows == 0)
            return res.status(404).json({message:"Failed to delete Enrollment"})
        return res.status(200).json({message:"Enrollment Deleted"})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

module.exports = {
    createEnrollment,
    getEnrollment,
    getEnrollments,
    updateEnrollment,
    deleteEnroll
}