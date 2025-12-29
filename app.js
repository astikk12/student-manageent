import express from"express";
import apps from "./src/routes/student.route.js";

const app=express();
app.use(express.json())
app.use("/v2/api",apps);
app.get("/",(req,res)=>{
  res.send("working fine and server is running  hey i am adarsh")
})

export default app;