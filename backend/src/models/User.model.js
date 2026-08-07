import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: String,
    email: String,
    password: {
        type: String, 
        select: false,
    },
    timezone: {
        type: String,
        default: 'UTC',
    },
}, {timestamps: true})


export default mongoose.model('user', UserSchema);
