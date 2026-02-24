const express=require("express")

const NoteModel=require("./models/note.model")

const cors= require("cors")

const path=require("path")

const app =express()

app.use(cors())

app.use(express.json())

app.use(express.static("./public"))

/*post api */
app.post("/api/notes",async(req,res)=>{
    const{title,description}=req.body
    const note = await NoteModel.create({title,description})
    res.status(201).json({
        message:"note created successfully",
        note
    })
})
 
/*get api */
/*fetching all the data from server to response*/
app.get("/api/notes",async(req,res)=>{
   const notes=await NoteModel.find()
   res.status(200).json({
    message:"notes fetched sucessfully",
    notes
   })
})

/*delete /api/notes/:id*/
/*deleting the node by fetching id from req.params */
app.delete("/api/notes/:id",async(req,res)=>{
    const id= req.params.id
    console.log(id)
    await NoteModel.findByIdAndDelete(id)
    res.status(200).json({
        message:"note deleted successfuully",
        
    })
})

/*Patch api 
--update the notes description by id
--req.body={description}
*/
app.patch("/api/notes/:id",async(req,res)=>{
    const id=req.params.id
    const {description}=req.body
    await NoteModel.findByIdAndUpdate(id,{description})
    res.status(200).json({
        message:"notes updated successfully"
    })
})

app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

module.exports=app
