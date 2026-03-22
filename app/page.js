"use client"

import {useEffect,useState} from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import CarCard from "../components/CarCard"

export default function Home(){

const [cars,setCars]=useState([])

useEffect(() => {

const fetchCars = async(city)=>{

 let url = "/api/cars"

 if(city){
  url += "?city="+city
 }

 const res = await fetch(url)
 const data = await res.json()

 setCars(data)

}
fetchCars()

},[])

return(

<div>

<Navbar/>

<Hero/>

<div>

{Array.isArray(cars) && cars.map(car => (
  <CarCard key={car.id} car={car}/>
))}

</div>

</div>

)

}
