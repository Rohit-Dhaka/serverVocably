import mongoose from "mongoose";
import config from "./config.js";

async function connectDb(){
    await mongoose.connect(config.MONGO_URL)
    console.log("App connect to database")
}
export default connectDb