import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: String,
    email: String,
    password: {
        type: String, 
        select: false,
    }
}, {timestamps: true})


export default mongoose.model('user', UserSchema);
