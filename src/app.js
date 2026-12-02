const express = require("express")
const noteModel = require("./models/note.model.js")
const app = express();

app.use(express.json()); //middleware

app.get('/', (req, res) => {
    res.send("Home page")
})

// POST
app.post('/notes', async (req, res) => {
    try {
        const data = req.body;
        const newItem = await noteModel.create({
            title: data.title,
            description: data.description,
        })
        res.status(201).json({
            "message": "note created successfully",
            note: newItem,
        })
    } catch (error) {
        res.status(400).json(error.message)
    }
})

// GET
app.get('/notes', async (req, res) => {
    try {
        const notes = await noteModel.find();
        res.status(200).json({
            "message": "Notes fetched successfully",
            notes: notes,
        })
    } catch (error) {
        res.status(400).json(error.message)
    }
})

// UPDATE
app.patch('/notes/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const description = req.body.description;
        await noteModel.findOneAndUpdate(
            { _id: id }, //filter
            { description: description } //update
        )
        res.status(200).json({ "message": "Note updated successfully" })
    } catch (error) {
        res.status(400).json(error.message)
    }
})

// DELETE
app.delete('/notes/:id',async(req,res)=>{
    try {
        const id=req.params.id;
        await noteModel.findOneAndDelete({_id:id});
        res.status(200).json({"message":"Note deleted successfully"})
    } catch (error) {
        res.status(400).json(error.message)
    }
})

module.exports = app;