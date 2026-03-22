const { exec } = require("child_process")

setInterval(()=>{

 console.log("Running scrapers...")

 exec("node scripts/runScrapers.js")

}, 1000 * 60 * 60)
