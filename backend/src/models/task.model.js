import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
    user: mongoose.Schema.Types.ObjectId,
    title: String, 
    completed: Boolean,
    cycles: Number, 
    cycles_done: Number,
    minutes: Number
}, {timestamps: true})

export default mongoose.model("task", taskSchema)