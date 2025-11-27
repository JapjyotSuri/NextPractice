import { comments } from "./data";
import { NextRequest } from "next/server";


export async function GET(request: NextRequest){
    const searchParams = request.nextUrl.searchParams;
    console.log("Search Params:", searchParams.toString());
    const query = searchParams.get("query");
    console.log("Query:", query);
    const sort = searchParams.get("sort");
    console.log("Sort:", sort);
    const newComments = comments.filter((comment) => {
        if(query){
            return comment.text.toLowerCase().includes(query.toLowerCase());
        }
        return [];
    })
    return Response.json(newComments)
}

export async function POST(request: Request){
    const comment = await request.json();
    const newComment = {
        id: comments.length + 1,
        text: comment.text
    }

    comments.push(newComment)
    return new Response(JSON.stringify(newComment),{
        headers: {"Content-Type": "application/json"},
        status: 201,
    })
}