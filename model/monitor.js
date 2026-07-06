const mongoose = require("mongoose");
const monitorschema =mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    url:{
        type:String,
        required:true
    },
    method:{
        type:String,
        default:"Get"

    },
    interval: {
        type:Number,
        default:5
    },
    lastalertsent:{
        type:Boolean,
        default:false
    }
    
});
module.exports=mongoose.model("monitor",monitorschema);
