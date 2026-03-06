const express = require('express');
const router = express.Router();
const Menu = require('../models/menu');

//create menu 
router.post("/" , async (req , res)=>{
    try{//collect data from the request
    let data  = req.body;
        console.log("here is dta : ",data);
    //now create menu object so we add in db.
    let newMenuItem = new Menu(data);

    let savedData = await newMenuItem.save();

    console.log("menu Data saved successfully");
    
    res.status(200).json(savedData);    
    }
    catch(err){
        console.log("failed to add menu due to some error : ", err);
        res.status(500).json({
            error : err.message
        })
    }
})

//read all doucments from menu collection
router.get("/" , async (req , res)=>{
    try{
        let data = await Menu.find();
        console.log("data fetched successfully");
        res.status(200).json(data);

    }
    catch(err){
        console.log("failed to fetch data....XXX");
        res.status(501).send({err : err.message});
    }
})


//update the particular menu records price based on dishname
router.put("/:name" , async (req , res)=>{
    try{
        let updatedItem = await Menu.findOneAndUpdate(
        { name: req.params.name },
        { price: req.query.price },
        { returnDocument: "after" }
        );

        res.status(201).json({updatedItem : updatedItem});
        console.log("data updated succcessfully", updatedItem);
    }
    catch(err){
        console.log("Failed to update record...error : ",err);
    }
})

router.delete("/" , async (req , res)=>{
    try {
        let deletedItem = await Menu.findOneAndDelete({name : req.query.name});
        res.status(201).json({deletedItem : deletedItem});
        console.log("record deleted successfully");
    } catch (error) {
        console.log("Failed to delet the record ERROR : ",err);
        res.status(501).json({error : err.message});
    }
})

module.exports = router;

