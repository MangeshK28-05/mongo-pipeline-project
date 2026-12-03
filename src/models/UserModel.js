import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number,
    city : String,
    isActive : {type : Boolean, default : true},
    createdAt: {type : Date, default : Date.now}
})

const User = mongoose.model('user', userSchema)
export default User