
import { NextRequest } from "next/server"
import { ConnectToDB } from "../../db";
// import { products } from "@/app/product-data"


type ShoppingCart = Record<string, string[]>;

const carts: ShoppingCart = {
  '1': ['123', '234'],
  '2': ['345', '456'],
  '3': ['234'],
}

// type Params = {
//   id: string;
// }
    

export async function GET(request:NextRequest, {params}:{params:Promise<{id: string}>}){
    const { db } = await ConnectToDB();
    // const resolvedParams = await params  // ✅ Await params
   const resolvedParams = await params;
  const userId = resolvedParams.id;
    const userCart = await db.collection('carts').findOne({ userId });

    if (!userCart){
        return new Response(JSON.stringify([]),{
            status: 200,
            headers: {
                "Content-Type": "application/json"
            } 
        })
    }
    const cartIds = userCart.cartIds
    const cartProducts = await db.collection("products").find({ id: {$in: cartIds}}).toArray()

    return new Response(JSON.stringify(cartProducts), 
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }

        }
    )
}

// export async function GET(request:NextRequest, {params}:{params:Promise<Params>}){
//     const resolvedParams = await params  // ✅ Await params
//     const userId = resolvedParams.id  
//     const productIds = carts[userId]

//     if (productIds === undefined){
//         return new Response(JSON.stringify([]),{
//             status: 200,
//             headers: {
//                 "Content-Type": "application/json"
//             } 
//         })
//     }
//     const cartProducts = productIds.map(id => products.find(p => p.id === id))

//     return new Response(JSON.stringify(cartProducts), 
//         {
//             status: 200,
//             headers: {
//                 "Content-Type": "application/json"
//             }

//         }
//     )
// }


type CartBody = {
    productId: string
}

interface Cart {
  _id?: string;
  userId: string;
  cartIds: string[];
}

export async function POST(request:NextRequest, {params}:{params:Promise<{id: string}>}){
     const { db } = await ConnectToDB();

    const resolvedParams = await params;
    const userId = resolvedParams.id;
    const body: CartBody = await request.json()
    const productId = body.productId

    const updatedCart = await db.collection<Cart>('carts').findOneAndUpdate(
    { userId },
    { $push: { cartIds: productId } },
    { upsert: true, returnDocument: 'after' },
  )
  const cartProducts = await db.collection('products').find({ id: { $in: updatedCart?.cartIds || [] } }).toArray()

    return new Response(JSON.stringify(cartProducts), 
        {
            status: 201,
            headers: {
                "Content-Type": "application/json"
            }

        }
    )
}

// export async function POST(request:NextRequest, {params}:{params:Promise<Params>}){
//     const resolvedParams = await params  // ✅ Await params
//     const userId = resolvedParams.id  
//     const body: CartBody = await request.json()
//     const productId = body.productId

//     carts[userId] = carts[userId]? carts[userId].concat(productId): [productId]
//     const cartProducts = carts[userId].map(id => products.find(p => p.id === id))

//     return new Response(JSON.stringify(cartProducts), 
//         {
//             status: 201,
//             headers: {
//                 "Content-Type": "application/json"
//             }

//         }
//     )
// }

export async function DELETE(request: NextRequest, { params }: { params: Promise<{id: string}> }) {
    const { db } = await ConnectToDB();
    const resolvedParams = await params;
     const userId = resolvedParams.id;
  const body = await request.json();
  const productId = body.productId;

    const updatedCart = await db.collection('carts').findOneAndUpdate(
    { userId },
    { $pull: { cartIds: productId } },
    { returnDocument: 'after' }
  );
  if (!updatedCart) {
    return new Response(JSON.stringify([]), {
      status: 202,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  }

    const cartProducts = await db.collection('products').find({ id: { $in: updatedCart.cartIds } }).toArray()

     return new Response(JSON.stringify(cartProducts), 
        {
            status: 202,
            headers: {
                "Content-Type": "application/json"
            }

        }
    )
}

// export async function DELETE(request: NextRequest, { params }: { params: Params }) {
//      const userId = params.id;
//   const body = await request.json();
//   const productId = body.productId;

//     carts[userId] = carts[userId]? carts[userId].filter(pid=>pid!==productId): []
//     const cartProducts = carts[userId].map(id => products.find(p => p.id === id))

//      return new Response(JSON.stringify(cartProducts), 
//         {
//             status: 202,
//             headers: {
//                 "Content-Type": "application/json"
//             }

//         }
//     )
// }

