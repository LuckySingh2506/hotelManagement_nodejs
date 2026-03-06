const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema(
    {
        name : {type : String , required : true}, 
        price : {type : Number , required : true},
        taste : {type : String }, 
        is_drink : {type : Boolean},
        ingredients : {type : Array},
        num_sales : {type : Number}
    }
)


//now create the model for that particular schema 

const Menu = mongoose.model('Menu' , menuSchema);
module.exports = Menu;