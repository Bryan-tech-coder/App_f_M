import { prisma } from "../../../lib/prisma";

export async function GET() {

const deals = await prisma.car.findMany({
where: { isDeal: true }
});

return Response.json(deals);

}
