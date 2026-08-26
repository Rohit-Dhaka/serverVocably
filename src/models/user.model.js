import mongoose from "mongoose";



const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'name is required']
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    },
    plan:{
        type:String,
        enum:['free','pro'],
        default:'free'        
    },
    bio:{
        type:String,
        default:"This is bio"
    },
    avatar:{
        type:String,
        default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIE7dK_YemrfjU85-JfxGzufeve7UUFqprNhISCsEmFA&s=10"
    },
    banner:{
        type:String,
        default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKdFUGScieQVUGypYWqKivRvj1AFFMES8V-GCW0666oA&s=10"
    },
    verifed:{
        type:Boolean,    
        default:false
    }
},{timestamps:true})
const userModel  =  mongoose.model('users', userSchema)
export default userModel;