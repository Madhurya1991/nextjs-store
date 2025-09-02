import NotFoundPage from "@/app/not-found"
// import {products} from "@/app/product-data"

export const dynamic = 'force-dynamic';

export default async function ProductsDetailPage({params}:{params:{id:string}}){
    // const product = products.find(p => p.id === params.id)
    const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL+"/api/products/"+params.id)
    const product = await response.json()

    if (!product){
        return <NotFoundPage />
    }
    return (
        <>
        {/* <h1 className="text-4xl font-bold mb-4">Product Detail</h1> */}
        <div className="container mx-auto p-8 flex flex-col md:flex-row">
            <div className="md:w-1/2 mb-4 md:mb-0 md:mr-8">
        
        <img 
        src={"/"+ product.imageUrl} 
        alt="Product Image"
        className="w-full h-auto rounded-lg shadow-md"
        />
        </div>
        
        <div >
        <h2 className="text-2xl text-gray-500 mb-6">{product!.name}</h2>
        <h3 className="text-2xl semi-bold mb-2">${product!.price}</h3>
        <h2 className="text-2xl semi-bold mb-2">Description</h2>
         <p className="text-gray-400">{product!.description}</p>
         </div>
         </div>
        </>
    )
}