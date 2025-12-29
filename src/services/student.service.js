import Student from "../models/model.student.js"

const createStudentData=async(data)=>{
try {
  const student= await Student.create(data);
  return student
} catch (error) {
  console.log("error data is not coming from controller")
}

}


const getAllStudentD=async()=>{
  return Student.find();
}

export default{createStudentData,getAllStudentD}