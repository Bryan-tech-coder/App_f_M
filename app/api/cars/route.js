import { NextResponse } from "next/server"
import prisma from "../../../lib/prisma"

export async function GET(req){

 const { searchParams } = new URL(req.url)

 const city = searchParams.get("city")
 const minPrice = searchParams.get("minPrice")
 const maxPrice = searchParams.get("maxPrice")

 const cars = await prisma.car.findMany({
  where:{
   city: city ? city : undefined,
   price:{
    gte: minPrice ? Number(minPrice) : undefined,
    lte: maxPrice ? Number(maxPrice) : undefined
   }
  },
  orderBy:{
   createdAt:"desc"
  },
  take:100
 })

 return NextResponse.json(cars)

}
