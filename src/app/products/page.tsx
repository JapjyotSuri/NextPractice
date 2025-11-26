import Link from "next/link";

export default function ProductListing(){
    const productId=100
    return <>
    <h1>Products listing page</h1>
    <h1><Link href="/products/1">Product 1</Link></h1>
    <h1><Link href="/products/2">Product 2</Link></h1>
    <h1><Link href="/products/3" replace>Product 3</Link></h1>
    <h1><Link href={`/products/${productId}`}>Product {productId}</Link></h1>
    </>
}