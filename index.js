import express from "express";
import dotenv from "dotenv"
import app from "./app.js"
import connectDb from "./src/config/db.cofig.js";
dotenv.config();

connectDb();
const Port=process.env.PORT||5000;
app.listen(Port,()=>{
  console.log("server is ruuning on port ",Port)
}
)