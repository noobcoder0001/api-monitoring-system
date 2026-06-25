const mongoose = require("mongoose");
const monitorlogschema =new mongoose.Schema({
    monitorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"monitor",
        required:true
    },
    statusCode:{
        type:Number,
        required:true
    },
    responseTime:{
        type:Number,
        required:true
    },
    success:{
        type:Boolean,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    });
module.exports=mongoose.model(
    "monitorlog",
    monitorlogschema
);