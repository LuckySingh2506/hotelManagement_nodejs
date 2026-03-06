const mongoose = require('mongoose');


//define the mongoDB connection url 

const mongoDBurl = "mongodb://127.0.0.1:27017/hotels";
//setup mDb conn

mongoose.connect(mongoDBurl);

//get  the default connection 
// mongoose maintain  a defalt  connection object  representing  the mongoDb conneection 

const db  = mongoose.connection;

//You define event listeners for the database connection 

db.on('connected' , ()=>{
    console.log("connected to mongoDb server...");
})

db.on('disconnected' , ()=>{
    console.log("disconnected to mongoDb server...");
})
db.on('error' , (err)=>{
    console.log("Failed to connect there is some error in the connection ..." , err);
})


// here we export the database connection 

module.exports = db;