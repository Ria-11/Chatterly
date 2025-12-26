import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const DBconnect = async function main(){
    try{
        await mongoose.connect(process.env.MONGODB_URI || 'http://localhost:27017/db_name');
        console.log('MongoDB is connected!');
    }
    catch(err){
        console.log('MongoDB connection error',err);
    }
    
}   

export default DBconnect;
