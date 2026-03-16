const {exec}=require("child_process")

setInterval(()=>{

exec("npm run scrape")
exec("npm run deals")

console.log("Updating cars...")

},3600000)
