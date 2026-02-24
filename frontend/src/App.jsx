import { useState, useEffect } from 'react'
import axios from "axios"


function App() {
  const [notes, setNotes] = useState([])

  console.log("helo")
  function fetchNotes(){
    axios.get("http://localhost:4000/api/notes")
      .then(res => {
        setNotes(res.data.notes)
      })
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  function handleSubmit(e){
    e.preventDefault()

    const{title,description}=e.target.elements

    console.log(title.value,description.value)

    axios.post("http://localhost:4000/api/notes",{
      title:title.value,
      description:description.value
    }).then(res=>{
      console.log(res)

      fetchNotes()
    })

  }

  function handelDeleteNote(noteId){
    axios.delete("http://localhost:4000/api/notes/"+noteId)
    .then(res=>{
      console.log(res.data)
      fetchNotes()
    })
   
  }

  return (
    <>
      <form className='note-create-form' onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder='Enter title'/>
        <input name='description' type="text" placeholder='Enter Description'/>
        <button>Create</button>
      </form>
      <div className="notes">
        {
          notes.map(note => {
            return <div className="note">
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={()=>{handelDeleteNote(note._id)}}>Delete</button>
            </div>
          })
        }
      </div>
    </>
  )
}

export default App
