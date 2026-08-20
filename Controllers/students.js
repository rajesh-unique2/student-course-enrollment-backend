const db = require("../Config/configuration");

const addStudent = async (req, res) => {
  let { name, email, phone, dept } = req.body;
  try {
      let existQuery = "select * from students where email = ?";
      let [find] = await db.query(existQuery, [email]);
    if(find.length > 0)
        return res.status(401).json({message:"Student Already Exist"})
    let create = "insert into students (name,email,phone,dept) values (?, ?, ?, ?)"
    let data = [name,email,phone,dept]
    await db.execute(create,data)
    return res.status(200).json({message:"Student Created Successfully"})
  } catch (err) {
        console.error("addStudent error:", err.message);
        return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getIndividualStudent = async(req,res)=>{
    let id = req.params.id
    if(!id)
        return res.status(404).json({message:"Invalid Input"})
    let student_id = id
    try{
        let findQuery = "select * from students where stu_id = ?"
        let findValue = [student_id]
        let [find] = await db.execute(findQuery,findValue)
        if(find.length < 1)
            return res.status(401).json({message:"Student Doesnot Exist"})
        return res.status(200).json({message:"Student Find Successfully",find})
    }catch(err){
        console.error("getIndividualStudent error:", err.message);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const getAllStudent = async (req,res)=>{
    try{
        let findQuery = "select * from students"
        let [students] = await db.execute(findQuery)
        if(!students.length)
            return res.status(404).json({message:"Student record Not Exist"})
        return res.status(200).json({message:"Students Record Find",students})
    }catch(err){
        console.error("getAllStudent error:", err.message);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const updateStudent = async (req,res) =>{
    let {name,email,phone,dept} = req.body
    let id = req.params.id
    if(!id)
        return res.status(404).json({message:"Invalid Update"})
    let student_id = id
    try{
        let updateQuery = "update students set name = ?,email = ?,phone = ?,dept = ? where stu_id = ?"
        let updateValues = [name,email,phone,dept,student_id]
        let [update] = await db.execute(updateQuery,updateValues)
        if(update.affectedRows == 0)
            return res.status(404).json({message:"Update Failed"})
        return res.status(200).json({message:"Student record Updated",update})
    }
    catch(err){
        console.error("updateStudent error:", err.message);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const deleteStudent = async(req,res)=>{
    let id = req.params.id
    if(!id)
        return res.status(404).json({message:"Invalid Delete"})
    let student_id = id
    try{
        let findQuery = "select * from students where stu_id = ?"
        let findValue = [student_id]
        let deleteQuery = "delete from students where stu_id = ?"
        let [exist] = await db.execute(findQuery,findValue)
        if(!exist.length)
            return res.status(404).json({message:"There is no Student Exist for the given student id"})
        let [delet] = await db.execute(deleteQuery,findValue)
        if(delet.affectedRows == 0)
            return res.status(404).json({message:"Student Doesnot Deleted"})
        return res.status(200).json({message:"Student Deleted Sucessfully"})
    }catch(err){
        console.error("deleteStudent error:", err.message);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

module.exports = {addStudent, getIndividualStudent,getAllStudent,updateStudent,deleteStudent}