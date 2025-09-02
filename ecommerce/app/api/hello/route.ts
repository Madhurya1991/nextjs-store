export async function GET(){
    return new Response(JSON.stringify({message: "Hello from route handler", 
        status:200
    }
    ))
}

export async function POST(){
    return new Response("Thank you for POSTING", 
        {status:200}
    )
}

export async function PUT(){
    return new Response("This is Put", 
        {status:200}
    )
}

