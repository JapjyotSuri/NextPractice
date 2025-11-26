export default async function ReviewListing(
    {params} : {params: Promise<{slug: string[]}>}
){
    const {slug} = await params;
    //we can get the name of the thing added in url by accessing slug[0 or 1] like this
    if(slug?.length == 2){
       return <>
    <h1>2 slugs present</h1>
    </> 
    }
    else if(slug?.length ==  1){
return <>
    <h1>1 slugs present</h1>
    </>
    }
    else{
    return <>
    <h1>docs page</h1>
    </>
    }
}