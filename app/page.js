"use client"

import {useEffect,useState} from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import CarCard from "../components/CarCard"

export default function Home(){

const [cars,setCars]=useState([])

useEffect(() => {

fetch("/api/cars")
  .then(res => res.json())
  .then(data => {

    if (Array.isArray(data)) {
      setCars(data)
    } else {
      setCars([])
    }

  })
  .catch(() => setCars([]))

}, [])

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
