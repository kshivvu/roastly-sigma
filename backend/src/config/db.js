import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config();



const connectDb=async()=>{
    try {
        const DATABASE_URI=process.env.DATABASE_URI;
        const conn=await mongoose.connect(DATABASE_URI)
        console.log(`database connected:${conn.connection.host}`) 
    } catch (error) {
        
        console.log(error)
        process.exit(1)
    }
}


export default connectDb;