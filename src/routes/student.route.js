import express from"express";
import studentController from "../controllers/student.controller.js";
studentController
const apps=express.Router();


apps.get("/student",studentController.getstudent);
apps.post("/student",studentController.createstudent)

export default apps;