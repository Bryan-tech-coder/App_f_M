const axios=require("axios")
const cheerio=require("cheerio")

async function scrape(){

const url="https://www.cars.com/shopping/results"

const {data}=await axios.get(url)

const $=cheerio.load(data)

$(".vehicle-card").each((i,el)=>{

const title=$(el).find(".title").text()

const price=$(el).find(".primary-price").text()

console.log(title,price)

})

}

scrape()
