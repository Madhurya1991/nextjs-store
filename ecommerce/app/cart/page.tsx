import ShoppingCartList from "./ShoppingCartList";

export const dynamic = 'force-dynamic';

export default async function CartPage() {
  const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL+'/api/users/2/cart', {
    cache: 'no-cache',
  });
  const cartProducts = await response.json();

  return (
    <ShoppingCartList initialCartProducts={cartProducts} />
  );
}

// export default function CartPage(){
//     const [cardIds] = useState(['123','345'])
//     const cartProducts = cardIds.map(id => products.find(p => p.id === id)!)
//     return (
//         <>
//         <h1>Shopping Cart</h1>
//         {
//             cartProducts.map(product =>(
//                 <Link key={product.id} href={"/products/"+product.id}>
//                 <h2>{product.name}</h2>
//                 <p>${product.price}</p>
//                 </Link>
//             ))
//         }
//         </>
//     )
// }