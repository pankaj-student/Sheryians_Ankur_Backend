// server ko create

const express =  require("express")
const noteModel = require("./models/note.model")

const app = express()
app.use(express.json())

// post

app.post('/api/notes', async (req,res)=>{
    const {title,description} = req.body

    const note = await noteModel.create({
        title,description
    })

    res.status(201).json({
        message:"note created successfully..",
        note
    })
})

// get

app.get("/api/notes",async(req,res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        message:"Notes fetch..",
        notes
    })
})

// Delete

app.delete("/api/notes/:id",async(req,res)=>{
   const id = req.params.id
  
   await noteModel.findByIdAndDelete(id)

   res.status(200).json({
    message:"notes delete sucessfully..."
   })
})

// patch

app.patch("/api/notes/:id", async(req,res)=>{
    const id = req.params.id
    const {description} = req.body

    await noteModel.findByIdAndUpdate(id,{description})

    res.status(200).json({
        message:"Notes Updated by successfully..."
    })
})

module.exports = app