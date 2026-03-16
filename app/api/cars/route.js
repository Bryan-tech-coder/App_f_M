import { prisma } from "../../../lib/prisma";

export async function GET() {

  try {

    const cars = await prisma.car.findMany();

    return Response.json(cars);

  } catch (error) {

    console.error(error);

    return Response.json({ error: "server error" }, { status: 500 });

  }

}
