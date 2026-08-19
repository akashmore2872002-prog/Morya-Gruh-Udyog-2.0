import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";


export async function POST(req:Request){

try{


const {id}=await req.json();


const filePath=path.join(
process.cwd(),
"feedback-data",
"feedback.json"
);


const data=fs.readFileSync(
filePath,
"utf8"
);


let reviews=JSON.parse(data);



reviews = reviews.filter(
(review:any)=>review.id !== id
);



fs.writeFileSync(
filePath,
JSON.stringify(
reviews,
null,
2
)
);



return NextResponse.json({
success:true
});


}
catch(error){

return NextResponse.json(
{
success:false,
error:String(error)
},
{
status:500
}
);

}

}