const { sendEmail } = require("../services/emailservice");
const cron =require("node-cron");
const Monitor= require("../model/monitor");
const Monitorlog= require("../model/monitorlog");
const {checkurl}=require("../services/monitorservice");
console.log("monitor job loaded");
cron.schedule("*/5 * * * *",async ()=>{
    try{
  
    const monitors =await Monitor.find();
    for(const monitor of monitors){
        const result=await checkurl(monitor.url);
        if(!result.success && !monitor.lastalertsent){
            await sendEmail("website down alert",
                `${monitor.name} is down \nURL:${monitor.url}`
            );
            monitor.lastalertsent=true;
            await monitor.save();
        }else if(result.success && monitor.lastalertsent){
            monitor.lastalertsent=false;
            await monitor.save();
        }
        await Monitorlog.create({ 
            monitorId:monitor._id,
            statusCode:result.status,
            responseTime:result.responseTime,
            success:result.success,

        });
        console.log(`checked:${monitor.name}`);


    }}catch(error){
        console.log("cron error",error.message);
    }
});