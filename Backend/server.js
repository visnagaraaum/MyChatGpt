import 'dotenv/config';
import express from 'express';
import cors  from 'cors';
import mongoose from "mongoose";


// const thrdRoute = require("./routes/Thred.routes.js");
import thrdRoute from "./routes/Thred.routes.js";

const app = express();
const port =8080;

app.use(express.json());
app.use(cors());



app.use("/api", thrdRoute);

app.listen(port,()=>{
    console.log("server Was started");
    // console.log(process.env.MONGODB_URL);
    connectMongoDb();
})





const connectMongoDb = async () =>{
    try{

       
mongoose.connect(process.env.MONGODB_URL) 
console.log("connected database");

    }catch(err){
        console.log(err);
    }
}