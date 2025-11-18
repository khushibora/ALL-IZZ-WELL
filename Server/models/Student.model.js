import mongoose from "mongoose";

const userSchema =new mongoose.Schema({
    username:{
        type:String,
        required: true,
    },
    email:{
        type: String,
        required: true
    },
    password:{

    },
    gender:{
        type:String,
        enum: ['male','female','others']
    },
    age:{
        type: Number,
        required: true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:['student', 'counsellor']
    }
    
},{timestamps:true});

export const User = mongoose.model('User', userSchema);