const express=require("express")

const app=express();

app.use(express.json()); //middleware

app.get('/',(req,res)=>{
    res.send("Home page")
})

const notes=[];

// POST req
app.post('/notes',(req,res)=>{
    const {title}=req.body
    notes.push(req.body);
    res.status(201).json({
        "message":`New note created successfully ${title}`
    })
})

// GET req
app.get('/notes',(req,res)=>{
    res.status(200).json({
        "message":"successfully fetched all data",
        notes:notes
    })
})

module.exports= app;