import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    role :{
        type :String,
        enum :[ "user" ,"assistant"],
        required : true
    },
    content:{
        type:String,
        require:true
    },
    timestamp :{
        type :Date,
        default: Date.now
    }
})

const ThredSchema = new mongoose.Schema({
    ThredId : {
        type:String,
        require:true,
        unique: true

    },
    title :{
        type:String,
        default :"New Chat"
    },
    messages :[MessageSchema],
    createdAt :{
        type :Date,
        default:Date.now
    },
    upadatedAt :{
        type : Date,
        default:Date.now
    }
})

export default mongoose.model("Thread" ,ThredSchema);   

