"use client";

import { useEffect, useState } from "react";


interface Review {
  id: number;
  name: string;
  city: string;
  product: string;
  title: string;
  rating: number;
  feedback: string;
  date: string;
  approved: boolean;
  verified: boolean;
  helpful: number;
}



export default function FeedbackDashboard() {


  const [reviews, setReviews] = useState<Review[]>([]);

  const [selected, setSelected] = useState<Review | null>(null);



  const loadReviews = async () => {

    const res = await fetch("/api/feedback/reviews");

    const data = await res.json();


    const reversed = [...data].reverse();


    setReviews(reversed);


    if (reversed.length > 0) {

      setSelected(reversed[0]);

    }

  };



  useEffect(() => {

    loadReviews();

  }, []);




  const approveReview = async (id:number) => {


    await fetch("/api/feedback/approve", {

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({id})

    });


    loadReviews();

  };





  const deleteReview = async (id:number) => {


    const confirmDelete = confirm(
      "Delete this review?"
    );


    if(!confirmDelete) return;



    await fetch("/api/feedback/delete", {

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({id})

    });


    loadReviews();

  };






 return (
  <div>
    <h1 className="text-red-600 text-3xl">
      NEW ADMIN PAGE LOADED
    </h1>



      <div className="grid md:grid-cols-3 gap-6">


        {/* Review List */}

        <div className="bg-white rounded-xl shadow p-5">


          <h2 className="text-xl font-bold mb-5">

            All Reviews

          </h2>



          {
            reviews.map((review)=>(


              <div

                key={review.id}

                onClick={()=>setSelected(review)}

                className="border-b py-4 cursor-pointer hover:bg-[#fff8e8] p-3 rounded"

              >


                <p className="font-bold">

                  {review.name}

                </p>



                <p className="text-yellow-500">

                  {"★".repeat(review.rating)}

                </p>



                <p className="text-sm text-gray-500">

                  {
                    review.approved
                    ? "Approved"
                    : "Pending"
                  }

                </p>



              </div>


            ))
          }


        </div>





       {selected ? (

<div>

<div className="flex justify-between items-start">

<div>

<h2 className="text-3xl font-bold">

{selected.title}

</h2>

<p className="text-gray-500 mt-1">

📦 {selected.product}

</p>

</div>

<div className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">

{selected.verified ? "✔ Verified Purchase" : ""}

</div>

</div>


<div className="mt-5 text-3xl text-yellow-500">

{"★".repeat(selected.rating)}

<span className="text-black text-xl ml-3">

{selected.rating}.0

</span>

</div>


<div className="mt-8 bg-gray-50 rounded-xl p-6">

<p className="text-lg text-gray-700 leading-8">

"{selected.feedback}"

</p>

</div>


<div className="mt-8 grid md:grid-cols-2 gap-4">

<div>

<p className="text-gray-500">

Customer

</p>

<p className="font-bold text-lg">

👤 {selected.name}

</p>

</div>

<div>

<p className="text-gray-500">

Location

</p>

<p className="font-bold text-lg">

📍 {selected.city}

</p>

</div>

<div>

<p className="text-gray-500">

Date

</p>

<p>

🗓 {selected.date}

</p>

</div>

<div>

<p className="text-gray-500">

Helpful

</p>

<p>

👍 {selected.helpful}

</p>

</div>

</div>


<div className="mt-6">

<span

className={`px-4 py-2 rounded-full text-white font-semibold ${
selected.approved
? "bg-green-600"
: "bg-orange-500"
}`}

>

{selected.approved ? "Approved" : "Pending Approval"}

</span>

</div>


<div className="flex gap-4 mt-10">

<button

onClick={()=>approveReview(selected.id)}

className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"

>

✅ Approve

</button>

<button

onClick={()=>deleteReview(selected.id)}

className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700"

>

🗑 Delete

</button>

</div>

</div>

) : (

<div className="flex items-center justify-center h-full text-gray-500 text-lg">

Select a review to view details

</div>

)}
      </div>

    </div>

  );

}