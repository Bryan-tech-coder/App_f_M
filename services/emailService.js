import nodemailer from "nodemailer"

export async function sendDealEmail(email,car){

const transporter = nodemailer.createTransport({
service:"gmail",
auth:{
user:process.env.EMAIL_USER,
pass:process.env.EMAIL_PASS
}
})

await transporter.sendMail({
from:"CarDealFinder",
to:email,
subject:"🔥 New Car Deal Found!",
html:`
<h2>Mega Deal Found</h2>
<p>${car.title}</p>
<p>Price: $${car.price}</p>
<a href="${car.link}">View Deal</a>
`
})

}
