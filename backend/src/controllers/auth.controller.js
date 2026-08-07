import mongoose from "mongoose";
import UserModel from "../models/User.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { createToken } from "../../utils/token.js";

const normalizeTimezone = (timezone) => {
    try {
        new Intl.DateTimeFormat('en-US', { timeZone: timezone }).format();
        return timezone;
    } catch {
        return 'UTC';
    }
};

const cookieOptions = {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

export const signup = async(req, res) => {
   const {email, timezone} = req.body;
   const user = await UserModel.findOne({email:email});
   if (user) {
       return res.status(409).json({message:"Email Already in Use"})
   }

    const hashedPass = await bcrypt.hash(req.body.password, 10);
    const newUser = new UserModel({
        ...req.body,
        password: hashedPass,
        timezone: normalizeTimezone(timezone),
    });
    await newUser.save();

    const token = createToken(newUser._id);
    res.cookie("token", token, cookieOptions);
    
    return res.status(200).json({message: "Succesfully Registered", user: newUser._id});

}

export const signin = async(req, res) => {
    const {email, password, timezone} = req.body;
    const user = await UserModel.findOne({email:email}).select("+password");
    if (!user) {
        return res.status(404).json({message: "Email not found"});
    }
    const checkPass = await bcrypt.compare(password,user.password);
    if (!checkPass) {
        return res.status(400).json({message: "Wrong password"})
    }
    user.timezone = normalizeTimezone(timezone);
    await user.save();
    const token = createToken(user._id);
    res.cookie("token", token, cookieOptions);
    return res.status(201).json({message: "Successfully signed in", user: user._id})
}

export const getMe = async(req, res) => {
    const user = await UserModel.findById(req.user).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json(user);
}

export const logout = async(req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        message: "Successfully logged out"
    });
}
