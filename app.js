const express=require("express");
const app =express();
const monitorroutes=require("./routes/monitorroutes");
app.use(express.json());
app.use("/api/monitor",monitorroutes);
app.get("/",(req,res)=>{
    res.send("api monitoring system");
});
module.exports=app;    