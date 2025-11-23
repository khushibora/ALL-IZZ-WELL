import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
  collegeName: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  collegeId:{
    type: String,
    requried: true,
  },

  phoneNumber: {
    type: String,
    required: true,
    unique: true
  },

  officialDocument:{
    type:String,
    required: true
  }

  

}, {
  timestamps: true
});


export const College = mongoose.model('College', collegeSchema);