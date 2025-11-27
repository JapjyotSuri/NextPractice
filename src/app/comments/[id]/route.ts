import { comments } from "../data";


export async function GET(request: Request,{params}: { params: Promise<{id: string}>}){
    const {id} = await params;
    console.log("ID:", id);
    const comment = comments.find((comment) => comment.id === parseInt(id))
    return Response.json(comment)
}

export async function PATCH(request: Request, {params}: { params: Promise<{id: string}>}){
    const {id} = await params;
    const body = await request.json();
    const index = comments.findIndex((comment) => comment.id === parseInt(id));
    comments[index].text = body.text;

    return Response.json(comments[index]);

}

export async function DELETE(request: Request,{params}: { params: Promise<{id: string}>}){
    const {id} = await params;
    console.log("ID:", id);
    const newComments = comments.filter((comment) => comment.id !== parseInt(id));
    return Response.json(newComments);
}