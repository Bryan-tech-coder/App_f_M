export default function Navbar() {

return (

<nav style={{
display:"flex",
justifyContent:"space-between",
padding:"20px",
background:"#020617"
}}>

<h2>🚗 CarDealFinder</h2>

<div>

<a style={{marginRight:"20px"}}>Deals</a>
<a style={{marginRight:"20px"}}>Alerts</a>
<a>Login</a>

</div>

</nav>

)

}
