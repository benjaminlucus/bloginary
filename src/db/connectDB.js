import mongoose from "mongoose";

const dbName = 'blogapp';

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${dbName}`);
        console.log('MONGODB connection HOST ', connectionInstance.connection.host);
    } catch (error) {
        console.error('MONGODB connection Error', error);
        throw error;
    }
}