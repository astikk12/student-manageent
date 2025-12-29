import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()
const connectDb=async()=>{
try {
  await mongoose.connect(process.env.Mongodb_Url);
  console.log("database connected")
} catch (error) {
  console.error("cannot connect wirth the database");
  process.exit(1)
}
}
export default connectDb;