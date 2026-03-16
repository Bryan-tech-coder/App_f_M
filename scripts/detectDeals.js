const {PrismaClient}=require("@prisma/client")

const prisma=new PrismaClient()

async function detect(){

const cars=await prisma.car.findMany()

const avg=cars.reduce((a,b)=>a+b.price,0)/cars.length

for(const car of cars){

const deal=car.price<avg*0.7

await prisma.car.update({
where:{id:car.id},
data:{isDeal:deal}
})

}

}

detect()
