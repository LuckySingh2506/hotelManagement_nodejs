const express = require("express");
const app = express();

const db  = require('./db.js');

const Person = require('./models/person.js');
const Menu = require("./models/menu.js");

//body parser parse the body from incoming request.
const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req.body()

//person routes
const personRoutes = require('./routes/personRoutes.js');
app.use("/person" , personRoutes);

//menu routes
const menuRoutes = require('./routes/menuRoutes.js');
app.use("/Menu" , menuRoutes);


app.get("/" , (req , res)=>{
    console.log("server is starteddddd...")
 res.send("hello wolrd");
}
)

//server listenmer at port number
app.listen(3000 , ()=>{
    console.log("Server started at port number 3000");
})