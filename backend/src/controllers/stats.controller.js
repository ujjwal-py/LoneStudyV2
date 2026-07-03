import mongoose from "mongoose";
import taskModel from "../models/task.model.js";
import UserModel from "../models/User.model.js";

export const getAllTasks = async (req, res) => {
   const tasks = await taskModel.find({user: req.user});
   res.status(201).json(tasks);
}



