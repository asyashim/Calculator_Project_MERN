import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import {connectDB} from "./database/db.js";
import userRoutes from "./routes/userRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

import dotenv from "dotenv";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());



const PORT = process.env.PORT ;
app.use(express.json());
app.use("/uploads",express.static("uploads"))
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);



 



app.listen(PORT,()=>{ 
    console.log("server running on port number 3000")
})