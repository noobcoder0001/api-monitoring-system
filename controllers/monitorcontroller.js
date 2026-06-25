const Monitorlog= require("../model/monitorlog");
const {checkurl}=require("../services/monitorservice");
const monitor= require("../model/monitor");
const Monitor =require("../model/monitor");
const monitorlog = require("../model/monitorlog");

const createmonitor=async(req,res)=>{
    try{
       const{name,url,method,interval}=req.body;

       const monitor=await Monitor.create({
        name,
        url,
        method,
        interval,
       });
        res.status(201).json(monitor);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
    };



    const getmonitor=async(req,res)=>{
        try{
            const monitor=await Monitor.find();
            res.status(200).json(monitor);
        
    }catch(error){
        res.status(500).json({message:error.message});
    }
};



const getmonitorbyid=async (req,res)=>{
    try{
        const monitor=await Monitor.findById(req.params.id);
        res.status(200).json(monitor);
    }catch(error){
        res.status(500).json({message:error.message});
    }
    };


    const deletemonitor=async(req,res)=>{
        try{
            const monitor=await Monitor.findByIdAndDelete(req.params.id);
             if(!monitor){
            return res.status(404).json({
                message:"Monitor not found"
            });
        }
            res.status(200).json(monitor);
        }catch(error){
            res.status(500).json({message:error.message});
        }
        };



        const updatemonitor=async(req,res)=>{
            try{
                const monitor=await Monitor.findByIdAndUpdate(
                    req.params.id,
                     req.body,
                   
                
                      {
                         new: true,
                           runValidators:true
                         });
                         if(!monitor){
                            return res.status(404).json({message:"monitor not found"});
                         }
                res.status(200).json(monitor);
            }
            catch(error){
                res.status(500).json({message:error.message});
            }
        };
        const checkmonitor=async(req,res)=>{
            try{
                const monitorlog=require("../model/monitorlog");
                const monitor=await Monitor.findById(req.params.id);
                if(!monitor){
                    return res.status(404).json({message:"monitor not found"});
                }
                const result= await checkurl(monitor.url);
                await monitorlog.create({
                    monitorId:monitor._id,
                    statusCode:result.status,
                    responseTime:result.responseTime,
                    success:result.success,
                });
            
            res.status(200).json(result);
        } catch(error){
            res.status(500).json({message:error.message});
        }
    };
    const getmonitorlog=async(req,res)=>{
        try{
            const logs= await Monitorlog.find({
                monitorId:req.params.id,
            });
            res.status(200).json(logs);
        }catch(error){
            res.status(500).json({
                message:error.message,
            });
        }
    };
    const getmonitorstats=async (req,res)=>{
        try{const logs=await Monitorlog.find({
            monitorId: req.params.id,
        });
        const totalchecks= logs.length;
        const successfullchecks=logs.filter(
            (logs)=>logs.success===true).length;
        const failedchecks=totalchecks-successfullchecks;
        const uptime=totalchecks===0?0
        :(successfullchecks/ totalchecks)*100;
        res.status(200).json({
            totalchecks,
            successfullchecks,
            failedchecks,
            uptime,
        });

        }catch(error){
            res.status(500).json({
                message:error.message,
            });
        }
};
    
        
        module.exports={createmonitor,
            getmonitor,
            getmonitorbyid,
            deletemonitor,
            updatemonitor,
            checkmonitor,
            getmonitorlog,
            getmonitorstats,
        };
