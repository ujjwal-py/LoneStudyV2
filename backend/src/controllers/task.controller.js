import TaskModel from "../models/task.model.js";

export const addTask = async(req, res) => {
   const { title, cycles, cycles_done, minutes, completed} = req.body;
   const userId = req.user;

   const newTask = new TaskModel({
       user: userId,
       title,
       completed,
       cycles,
       cycles_done,
       minutes
   });

   await newTask.save();
   res.status(201).json({
       message: "Task created successfully",
       task: newTask
   });
}

export const updateTask = async (req, res) => {
   const id = req.params.id;
   if (!id) {
       return res.status(400).json({message: "task id is required"})
   }
   const task = await TaskModel.findByIdAndUpdate(
       id,
       req.body,
       {new: true}
   )
   if (!task) {
       return res.status(404).json({message: "Task not found"})
   }
   return res.status(200).json({message: "Task Updated"})
}
