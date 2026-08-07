import mongoose from "mongoose";
import taskModel from "../models/task.model.js";
import UserModel from "../models/User.model.js";
import { DateTime } from 'luxon';

const getPeriodRange = (period, timezone) => {
   const zonedNow = DateTime.now().setZone(timezone);
   const now = zonedNow.isValid ? zonedNow : DateTime.now().setZone('UTC');
   let start;

   if (period === 'day') start = now.startOf('day');
   else if (period === 'week') start = now.startOf('week');
   else if (period === 'month') start = now.startOf('month');
   else return null;

   const unit = period === 'day' ? 'days' : period === 'week' ? 'weeks' : 'months';

   return {
      start: start.toUTC().toJSDate(),
      end: start.plus({ [unit]: 1 })
         .toUTC()
         .toJSDate(),
   };
};

const getUserTimezone = async (userId) => {
   const user = await UserModel.findById(userId).select('timezone');
   return user?.timezone || 'UTC';
};


export const getAllTasks = async (req, res) => {
   const tasks = await taskModel.find({user: req.user});
   res.status(201).json(tasks);
}


export const getTotalTask = async (req, res) => {
   const {period} = req.query;
   const range = getPeriodRange(period, await getUserTimezone(req.user));
   if (!range) return res.status(400).json({message: 'Invalid period'});
   const total = await taskModel.aggregate([
      {
         $match: {
            user: new mongoose.Types.ObjectId(req.user),
       
            updatedAt: {
               $gte: range.start,
               $lt: range.end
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
   const {period} = req.query;
   const range = getPeriodRange(period, await getUserTimezone(req.user));
   if (!range) return res.status(400).json({message: 'Invalid period'});

   const total = await taskModel.aggregate([
      {
         $match: {
            user: new mongoose.Types.ObjectId(req.user),
       
            updatedAt: {
               $gte: range.start,
               $lt: range.end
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


