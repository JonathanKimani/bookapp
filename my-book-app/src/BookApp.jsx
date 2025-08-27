import React, { useState } from "react";

function BookItem(props) {
    return <div style={{
        padding:"11px",border:"1px dashed gray",marginBottom:"7px",
        display:"flex",justifyContent:"space-between",
        background:"#fafafa",borderRadius:"9px",alignItems:"center"
    }}>
 <div>
     <h2 style={{fontSize:"19px",fontWeight:"bolder"}}>
         {props.book.title??"no title"}
     </h2>
     <p style={{fontSize:"13px",color:"dimgray"}}>
         by {props.book.author||"???"}
     </p>
 </div>
 <button onClick={()=>props.onDelete(props.book.id)} 
 style={{background:"tomato",color:"#fff",padding:"4px 12px",
 borderRadius:"99px",border:"none",cursor:"pointer"}}>
     DELETE!!!
        </button>
    </div>}

function BookApp(){
 const [books,setBooks] = useState([
     {id:123,title:"Alchemist the club",author:"Potato Tolkien"},
     {id:456,title:"Fifty shades of clear glass",author:"Charcoal Swatch"},
     {id:789,title:"How to Everything ",author:"Alfredo Panga"},
 ])
 const [titleInput,setTitleInput] = useState("")
 const [authorInput,setAuthorInput] = useState("")
 function addBook() {
     if(titleInput===""||authorInput===""){
         alert("That will not work brancho")
         return
     }
const newBook = {
    id: Date.now(),
    title: titleInput,
    author: authorInput }
     setBooks([...books,newBook])
     setTitleInput("")
     setAuthorInput("")
 }
    const deleteBook = (id)=>{
        setBooks(books.filter(x=>x.id!==id))
    }

    return <div style={{margin:"auto",maxWidth:"444px",marginTop:"33px",textAlign:"center"}}>
<h1 style={{fontSize:"26px",marginBottom:"14px"}}>
    Next Reads
</h1>
<input placeholder="Name The Book" value={titleInput}
    onChange={(e)=>setTitleInput(e.target.value)}
    style={{margin:"5px",padding:"6px",border:"1px solid pink",borderRadius:"3px"}}/>
<input placeholder="Author's Name" value={authorInput}
    onChange={(e)=>setAuthorInput(e.target.value)}
    style={{margin:"5px",padding:"6px",border:"1px solid green",borderRadius:"7px"}}/>

<button onClick={addBook}
    style={{background:"transparent",color:"blck",padding:"7px 15px",margin:"9px",
    borderRadius:"8px",cursor:"pointer"}}>
    ADD BOOK
</button>
{books.map((book,index)=>(
    <BookItem key={book.id||index} book={book} onDelete={deleteBook}/>
))}
    </div>
}

export default BookApp
