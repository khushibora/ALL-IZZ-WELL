import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const adminSchema = new mongoose.Schema({
  password: {
    type: String,
    required: [true,"password is required"],
    minlength: 6
  },
  email: {
    type: String,
    required: true,
    unique: [true,'email is required'],
    lowercase: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin'],
    required: true
  },

  verifyOtp:{
    type:String,
    default: ""
  },
  expiryOtp:{
    type: Date,
    default: 0
  }
  ,

  approved:{
    type:Boolean,
    default:false,
    required: function(){
      return this.role === 'admin';
    }
  }
}, {timestamps: true});


adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    console.log(`error in hashing the password: ${error}`);
  }

});

adminSchema.methods.comparePassword =async function(adminPassword) {
  return bcrypt.compare(adminPassword, this.password);
};


export const Admin = mongoose.model('Admin', adminSchema);