import TaskModel from "../models/task.model.js";

export const addTask = async(req, res) => {
   try {
        const { title, cycles, cycles_done, minutes } = req.body;
        const userId = req.body.user;

        const newTask = new TaskModel({
            user: userId,
            title,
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
   catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
   }
}
