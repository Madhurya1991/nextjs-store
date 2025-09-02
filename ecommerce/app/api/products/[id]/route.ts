// import { products } from "@/app/product-data"
import { NextRequest } from "next/server"
import { ConnectToDB } from "../../users/db"

// type Params = {
//     id: string
// }

export async function GET(request:NextRequest, {params}:{params:Promise<{id: string}>}){
     const { db } = await ConnectToDB()
     const resolvedParams = await params;
    const productId = resolvedParams.id
    // const product = products.find(p=> p.id === productId)
    const product = await db.collection('products').findOne({id: productId})

    if (!product){
        return new Response("Product Not Found", {
            status:404,
        })
    }
    return new Response(JSON.stringify(product), 
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }

        }
    )
}