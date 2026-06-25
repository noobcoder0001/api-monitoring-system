const express =require ("express");
const router=express.Router();
const {createmonitor,
    getmonitor,
    getmonitorbyid,
    deletemonitor,
    updatemonitor,
    checkmonitor,
    getmonitorlog,
    getmonitorstats,
}= require("../controllers/monitorcontroller");

router.post("/",createmonitor);
router.get("/",getmonitor);
router.get("/:id/logs",getmonitorlog);
router.get("/:id/stats",getmonitorstats);
router.get("/check/:id",checkmonitor);
router.get("/:id",getmonitorbyid);
router.delete("/:id",deletemonitor);
router.put("/:id",updatemonitor);
module.exports=router;
