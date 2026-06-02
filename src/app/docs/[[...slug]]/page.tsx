export default async function Docs ({
    params,
} : {
    params: { slug: string [] };
}) {
    const { slug} = await params;
//in this case slug is an array and we need if condition to check if slug is empty or not

    if(slug?.length === 2 ) { ////? means exist or not if exist then check length otherwise return undefined
        return (
            <h1> Viewing docs for feature {slug[0]} and concept {slug[1]}</h1>
        );
    } else if (slug?.length === 1) {
            return <h1> Viewing docs for feature {slug[0]} </h1>
    }
    return <h1> Docs home page </h1>
}
