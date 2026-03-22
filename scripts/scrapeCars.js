const axios = require("axios")
const cheerio = require("cheerio")
const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

async function scrapeCars(){
 try{

  const url = "https://newyork.craigslist.org/search/cta"

  const { data } = await axios.get(url,{
   headers:{
    "User-Agent":
     "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"
   }
  })

  const $ = cheerio.load(data)

  let count = 0

  const cars = $("li.cl-static-search-result")

  for(let i = 0; i < cars.length; i++){

   const el = cars[i]

   const title = $(el).find(".title").text().trim()
   const priceText = $(el).find(".price").text().replace("$","")
   const link = $(el).find("a").attr("href")

   const price = parseInt(priceText)

   if(title && price){

await prisma.car.upsert({
 where:{ link },

 update:{},

 create:{
  title,
  price,
  link,
  location:"New York",
  city:"newyork",
  state:"NY",
  isDeal:false
 }
 
})

    count++
   }

  }

  console.log("Cars added:", count)

 }catch(err){
  console.error(err)
 }
}

scrapeCars()
