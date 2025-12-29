import mongoose from "mongoose";
const profileSchema=mongoose.Schema({
  address:{
    type:String,

  },
  phone:Number
})
export default mongoose.model("profile",profileSchema)