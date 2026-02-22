const mongoose=require("mongoose")
const  noteschema = new mongoose.Schema({
    title:String,
    description:String
})
const NoteModel=mongoose.model("notes",noteschema)
module.exports=NoteModel