const express = require("express");
const app = express();
const {connectMq} = require("./RabbitMq/rabbit");
const router = require("./Router/router")
app.use(express.json());

app.listen(3002,()=>{
    console.log("User server run 3002")
})

app.get("/api",(req,res)=>{
    res.send("User")
})

app.use("/api",router);



connectMq();