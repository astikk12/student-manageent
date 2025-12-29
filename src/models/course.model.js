import mongoose from "mongoose";

const courseSchema=mongoose.Schema({
  name:String,
  credit:Number
})
export default mongoose.model("course",courseSchema)