import express from "express";
import { updateRoleToInstructor } from "../controllers/instructorController.js";
const instructorRouter = express.Router()

//Add Instructor Role
instructorRouter.get('/update-role', updateRoleToInstructor)

export default instructorRouter
