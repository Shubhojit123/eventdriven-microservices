const mongoose = require("mongoose");

exports.dbConnect = async () =>{
    await mongoose.connect("mongodb://localhost:27017/microservics")
    .then(()=>{
        console.log("Db connected");
    })
    .catch((err)=>{
        console.log(err);
    })
};


