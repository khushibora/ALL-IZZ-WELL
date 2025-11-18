import mongoose from 'mongoose';

const CounsellorSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
    },
    password:{
        type: String,
        required: true,
    },
    role:{
        type: String,
        enum:["counsellor", "college-counsellor"],
        required: true,
    },
    age:{
        type: String,
        required: true,
    },
    gender:{
        type: String,
        enum:["Male", "Female"]
    },
    phoneNumber:{
        type: String,
        required: true
    },
    
},{timestamps: true});

const Counsellor = mongoose.model('Counsellor', CounsellorSchema);