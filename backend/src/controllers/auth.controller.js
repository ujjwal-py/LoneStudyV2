import mongoose from "mongoose";
import UserModel from "../models/User.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { createToken } from "../../utils/token.js";

export const signup = async(req, res) => {
   const {email} = req.body;
   const user = await UserModel.findOne({email:email});
   if (user) {
       return res.status(409).json({message:"Email Already in Use"})
   }

    const hashedPass = await bcrypt.hash(req.body.password, 10);
    req.body.password = hashedPass;
    const newUser = new UserModel(req.body);
    await newUser.save();
    // const token = createToken(newUser._id);
    // res.cookie("token", token, {
    //     httpOnly:true,
    //     secure: true,
    //     sameSite:"None",
    //     path:"/",
    //     maxAge: 7*24*60*60*1000
    // });
    
    return res.status(200).json({message: "Succesfully Registered", user: newUser._id});

}

export const signin = async(req, res) => {
    const {email, password} = req.body;
    const user = await UserModel.findOne({email:email}).select("+password");
    if (!user) {
        return res.status(404).json({message: "Email not found"});
    }
    const checkPass = await bcrypt.compare(password,user.password);
    if (!checkPass) {
        return res.status(400).json({message: "Wrong password"})
    }
    const token = createToken(user._id);
    res.cookie("token", token, {
        httpOnly:true,
        sameSite:"None",
        secure: true,
        path:"/",
        maxAge: 7*24*60*60*1000
    });
    return res.status(201).json({message: "Successfully signed in", user: user._id})
}

export const getMe = async(req, res) => {
    const user = await UserModel.findById(req.user).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json(user);
}

export const logout = async(req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "None",
        secure: true,
        path: "/"
    });

    return res.status(200).json({
        message: "Successfully logged out"
    });
}

