import mongoose, { Types } from "mongoose";


const Student_schema=mongoose.Schema({
name:{
  type:String,
  required:true,
},
age:Number,
email:{
  type:String,
  unique:true,
  required:true,
},
course:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"course"
},
profile:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"profile"
}
},{timestamps:true});

export default mongoose.model("Student",Student_schema)