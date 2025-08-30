import mongoose from 'mongoose';

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://renurawat2407:resume123@cluster0.1oi5yum.mongodb.net/RESUME')
.then(() => console.log('db connected') )};
    