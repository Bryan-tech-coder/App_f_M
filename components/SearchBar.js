"use client"
import { useState } from "react"

export default function SearchBar({onSearch}){

 const [city,setCity] = useState("")

 return(

  <div style={{display:"flex",gap:"10px"}}>

   <input
    placeholder="City"
    value={city}
    onChange={(e)=>setCity(e.target.value)}
   />

   <button onClick={()=>onSearch(city)}>
    Search
   </button>

  </div>

 )

}
