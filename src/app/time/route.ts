export const dynamic = "force-static";//this lin enfroces caching
//if we only add the above the value os reloaded only when the application is rebuilt and caching only works in prod builds not dev builds
export const revalidate = 10; //this line enforces revalidation after every 10 seconds

export async function GET(){
    return Response.json({time: new Date().toLocaleTimeString()})
}