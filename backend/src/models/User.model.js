import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: String,
    email: String,
    password: String,
}, {timestamps: true})


export default mongoose.model('user', UserSchema);
