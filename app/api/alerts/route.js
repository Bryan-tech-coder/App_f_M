import {prisma} from "../../../lib/prisma"

export async function POST(req){

const {email}=await req.json()

const user=await prisma.user.create({
data:{email}
})

return Response.json(user)

}
