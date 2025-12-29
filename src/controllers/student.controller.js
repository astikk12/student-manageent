import studentService from "../services/student.service.js";
const createstudent=async(req,res)=>{
const student=  await studentService.createStudentData(req.body);
 res.status(201).json(student)

}

const getstudent=async(req,res)=>{
 const student= await studentService.getAllStudentD();
 res.json(student)
}

export default{getstudent,createstudent}