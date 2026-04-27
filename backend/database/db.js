import mongoose from 'mongoose';
export const connectDB= async()=>{
    try{

    
        await mongoose.connect('mongodb://localhost:27017/calculator',{})
        console.log("MongoDB connected Successfully")
    }catch(err){
        console.log(err)

}}
