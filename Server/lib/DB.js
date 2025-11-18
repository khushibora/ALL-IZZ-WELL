import mongoose from 'mongoose';
import dotenv from 'dotenv'
dotenv.config();
export const db = async ()=>{
    try {
        // console.log(process.env.MONGO_URI);
       await mongoose.connect(process.env.MONGO_URI);
       console.log(`mongodb connected successfully`);
    } catch (error) {
        console.log(`error in connecting mongodb: ${error}`);
        process.exit(1);
    }
}