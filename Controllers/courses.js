const db = require("../config/configuration");

const addCourse = async (req,res) =>{
    let {name,credit,description} = req.body
    try{
        let addQuery = 'insert into courses (c_name, credits, description) values (?, ?, ?)'
        let addValue = [name,credit,description]
        let [add] = await db.execute(addQuery,addValue)
        if(!add.insertId)
            return res.status(400).json({message:"Failed to add course"})
        return res.status(200).json({message:"Course Added Successfully"})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const getCourses = async (req,res)=>{
    try{
        let findQuery = "select * from courses"
        let [courses] = await db.execute(findQuery)
        if(courses.length < 0)
            return res.status(404).json({message:"Courses not available"})
        return res.status(200).json({message:"Courses Find Successfully",courses})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const getCourse = async (req,res)=>{
    let id = req.params.id
    try{
        let findQuery = 'select * from courses where C_id = ?'
        let findValue = [id]
        let [course] = await db.execute(findQuery,findValue)
        if(course.lenght < 1)
            return res.status(404).json({message:"No Course Available"})
        return res.status(200).json({message:"Course is Available",course})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const updateCourse = async(req,res)=>{
    let id = req.params.id
    if(!id)
        return res.status(404).json({message:"Invalid Update"})
    try{
        let {name,credit,description} = req.body
        let updateQuery = "update courses set c_name = ?,credits = ?,description = ? where c_id = ?"
        let updateValues = [name,credit,description,id]
        let [update] = await db.execute(updateQuery,updateValues)
        if(update.affectedRows == 0)
            return res.status(404).json({message:"Course not Updated"})
        return res.status(200).json({message:"Course Updated"})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const deleteCourse = async (req,res)=>{
    let id = req.params.id
    if(!id)
        return res.status(404).json({message:"Invalid Delete"})
    try{
        let deleteQuery = 'delete from courses where c_id = ?'
        let deleteValue = [id]
        let [delet] = await db.execute(deleteQuery,deleteValue)
        if(delet.affectedRows == 0)
            return res.status(404).json({message:"Course not Delted"})
        return res.status(200).json({message:"Course is Delted"})
    }catch(err){
        return res.status(500).json({message:"Internal Server Error"})
    }
}

module.exports = {addCourse,getCourses,getCourse,updateCourse,deleteCourse}