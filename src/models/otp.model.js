import mongoose from "mongoose";


const otpSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    otpHash:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    type:{
        type:String,
        enum:['email-verify', 'forget-password']        
    },
    createAt:{ 
        type:Date,
        default:Date.now,
        expires:600
    }
})

const otpModel = mongoose.model('otps' , otpSchema)
export default otpModel;