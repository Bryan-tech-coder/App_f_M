export default function CarCard({car}){

 return(

  <div className="carCard">

   <h3>{car.title}</h3>

   <p>${car.price}</p>

   {car.isDeal && (
    <span className="dealBadge">
     🔥 Good Deal
    </span>
   )}

   <a href={car.link} target="_blank">
    View Listing
   </a>

  </div>

 )

}
