import { SearchParams } from "next/dist/server/request/search-params";
import Link from "next/link";

export default async function NewsArticle({params, searchParams}: {
    params: Promise<{articlesId: string}>,
    searchParams: Promise<{lang?: "en" | "es" | "fr"}>
}){
    const productId=100
    const {articlesId} = await params
    const {lang = "en"} = await searchParams
    return <>
    <h1>News Article id is {articlesId}</h1>
    <p>Reading in language {lang}</p>
    <h1><Link href={`/articles/${articlesId}?lang=en`}>English</Link></h1>
    <h1><Link href={`/articles/${articlesId}?lang=es`}>Spanish</Link></h1>
    <h1><Link href={`/articles/${articlesId}?lang=fr`}>French</Link></h1>
    </>
}