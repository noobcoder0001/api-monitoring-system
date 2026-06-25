
const dns =require("dns");
dns.setDefaultResultOrder("ipv4first");
const dotenv=require("dotenv");
dotenv.config();

require("./jobs/monitorjob");
const app=require("./app");
const connectdb=require("./config/db");
connectdb();
const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});

