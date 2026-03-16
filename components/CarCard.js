export default function CarCard({car}){

return(

<div style={{
background:"#1e293b",
padding:"20px",
borderRadius:"10px",
margin:"10px"
}}>

<h3>{car.title}</h3>

<p>${car.price}</p>

{car.isDeal && (
<p style={{color:"lime"}}>🔥 Mega Deal</p>
)}

<a href={car.link} target="_blank">
View Listing
</a>

</div>

)

}
