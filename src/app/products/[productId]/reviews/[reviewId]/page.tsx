import { notFound } from "next/navigation";


export default async function ProductListing({params} : {params: Promise<{reviewId: string , productId: string}>}){
    const {reviewId , productId }=(await params)
    
    if(parseInt(reviewId) > 1000){
console.log('reviewId is', 
    reviewId)
       notFound(); //here we are manually showing the not found page
       //we can also add a specific 404 page here by adding a not-found.tsx file inside the dynamic folder to give a more custom look
    }
    return <>
    <h1>Reviews detail for review {reviewId} for product {productId}</h1>
    </>
}