const express = require('express');

const router = express.Router();

const Person = require('./../models/person');
//create Person

router.post("/" , async (req , res)=>{
    
    try{
    const data  = req.body // assuming that  request body  contains the person data 

    const newPerson = new Person(data);

    const savedPerson = await newPerson.save();

    console.log("data saved successfully ");

    res.status(200).json(savedPerson);
    }
    catch(err){
        console.log("error on saving  data successfully");
        res.status(500).json({err : err.message});
    }

});


//Read all Person

router.get("/" , async (req , res)=>{
    try{
    const data = await Person.find();
    console.log("data fetched successfully");
    res.status(200).send(data);
    }
    catch(err){
        console.log("there is an error in fetching the data", err);
        res.status(500).send(err);
    }
})

//Update Person 

router.put("/:naam" , async (req , res)=>{
    try{
    let data = req.body;
        console.log(data);
    let updatedPerson = await Person.updateOne({email: data.email} , {name : req.params.naam});
    res.status(200).send(updatedPerson);
    console.log("Person updated successfully");
    }
    catch(err){
        console.log("hey man there is an error in updating the given one")
        res.status(500).json({err : err.message})
    }
    
})

//delete Person 

router.delete("/" , async (req , res)=>{
    try{
        let data = req.body;
        await Person.deleteOne({name : data.name});
        console.log("person deleted successfully...");
        res.status(200).send("data deleted successfully");
    }
    catch(err){
        console.log("Failed to delete Person"+err);
        res.status(500).send("Failed to delete", err);
    }
    
})

module.exports = router;
