import { cookies, headers } from "next/headers";

export async function GET(request: Request)
{
    const headersList=await headers();
    // console.log("Headers List:", headersList);
    console.log('Authorization token is', headersList.get('Authorization'));

    //we can set cookies by either sending in in the header of the response with "Set-Cookie" key in the header or by doing the below
    const cookieStore = await cookies();
    cookieStore.set("user","japjyotsingh");
    console.log("Cookies:", cookieStore.get("user"));
    return new Response("profile page")
}