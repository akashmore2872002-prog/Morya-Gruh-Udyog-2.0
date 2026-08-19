import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";


export async function POST(req: Request) {

  try {

    const { id } = await req.json();


    const filePath = path.join(
      process.cwd(),
      "feedback-data",
      "feedback.json"
    );


    const fileData = fs.readFileSync(
      filePath,
      "utf8"
    );


    let reviews = JSON.parse(fileData);



    reviews = reviews.map((review:any)=>{

      if(review.id === id){

        return {
          ...review,
          approved:true
        };

      }

      return review;

    });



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


  } catch(error){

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