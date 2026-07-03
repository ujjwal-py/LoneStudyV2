import mongoose from "mongoose";
import UserModel from "../models/User.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export const signup = async(req, res) => {
   const {email} = req.body;
   try {
        const user = await UserModel.findOne({email:email});
        if (user) {
            res.status(409).json({message:"Email Already in Use"})
        }
        else {
            const hashedPass = await bcrypt.hash(req.body.password, 10);
            req.body.pass = hashedPass;
            const newUser = new UserModel(req.body);
            await newUser.save();
            res.status(200).json(newUser);
        }
   }
   catch (err) {
        res.status(500).json({message: "Internal Server Error"})
   }
}

