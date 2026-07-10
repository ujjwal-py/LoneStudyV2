import mongoose from "mongoose";
import taskModel from "../models/task.model.js";
import UserModel from "../models/User.model.js";

import { startOfDay, startOfNextDay, startOfWeek, startOfNextWeek, startOfMonth, startOfNextMonth } from "../../utils/generate_dates.js";


export const getAllTasks = async (req, res) => {
   const tasks = await taskModel.find({user: req.user});
   res.status(201).json(tasks);
}


export const getTotalTask = async (req, res) => {
   // console.log(req.user)
   const {period} = req.query;
   let start;
   let end;
   if (period === "day") {
      start = startOfDay;
      end = startOfNextDay;
   } 
   else if (period === "week") {
      start = startOfWeek;
      end = startOfNextWeek;
   }
   else if (period === "month") {
      start = startOfMonth;
      end = startOfNextMonth;
   }
   const total = await taskModel.aggregate([
      {
         $match: {
            user: new mongoose.Types.ObjectId(req.user),
       
            createdAt: {
               $gte: start,
               $lt: end
            }
         }
      },
      {
         $group : {
            _id: "$completed", 
            count : {
               $sum: 1
            }
         }
      }
   ])
   res.status(200).json({result: total})
}

export const getTotalMinutes = async(req, res) => {
   //  console.log(req.user)
   const {period} = req.query;
   let start;
   let end;
   if (period === "day") {
      start = startOfDay;
      end = startOfNextDay;
   } 
   else if (period === "week") {
      start = startOfWeek;
      end = startOfNextWeek;
   }
   else if (period === "month") {
      start = startOfMonth;
      end = startOfNextMonth;
   }

   const total = await taskModel.aggregate([
      {
         $match: {
            user: new mongoose.Types.ObjectId(req.user),
       
            createdAt: {
               $gte: start,
               $lt: end
            }
         }
      },
      {
         $group : {
            _id: null, 
            totalMinutes : {
               $sum: "$minutes"
            }
         }
      }
   ])
   res.status(200).json({result: total})

   
}


