"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";


export default function OrderPage() {


  const searchParams = useSearchParams();


  const productName =
    searchParams.get("product") || "Bhajani Chakli";


  const price =
    Number(searchParams.get("price")) || 180;



  const [quantity,setQuantity] = useState(1);


  const [customer,setCustomer] = useState({

    name:"",
    mobile:"",
    address:""

  });



  const total = price * quantity;



  const handleSubmit = (e:React.FormEvent)=>{

    e.preventDefault();


    const order = {

      product:productName,

      quantity,

      total,

      customer

    };


    localStorage.setItem(
      "order",
      JSON.stringify(order)
    );


    window.location.href="/checkout";

  };



  return (

    <div className="min-h-screen bg-[#fff8e8] py-10 px-5">


      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">


        <h1 className="text-3xl font-bold text-[#7b1e1e] text-center">

          Place Your Order

        </h1>



        <div className="mt-8">


          <h2 className="text-xl font-bold">

            {productName}

          </h2>


          <p className="text-gray-600">

            Price: ₹{price}

          </p>



          <div className="flex items-center gap-5 mt-5">


            <button

              onClick={()=>quantity>1 && setQuantity(quantity-1)}

              className="bg-gray-200 px-4 py-2 rounded"

            >

              -

            </button>



            <span className="text-xl font-bold">

              {quantity}

            </span>



            <button

              onClick={()=>setQuantity(quantity+1)}

              className="bg-[#7b1e1e] text-white px-4 py-2 rounded"

            >

              +

            </button>


          </div>


          <p className="text-xl font-bold mt-5">

            Total: ₹{total}

          </p>


        </div>





        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >


          <input

            required

            placeholder="Customer Name"

            className="w-full border p-3 rounded"

            onChange={(e)=>

              setCustomer({

                ...customer,

                name:e.target.value

              })

            }

          />



          <input

            required

            placeholder="Mobile Number"

            type="tel"

            className="w-full border p-3 rounded"

            onChange={(e)=>

              setCustomer({

                ...customer,

                mobile:e.target.value

              })

            }

          />



          <textarea

            required

            placeholder="Full Address"

            className="w-full border p-3 rounded"

            rows={4}

            onChange={(e)=>

              setCustomer({

                ...customer,

                address:e.target.value

              })

            }

          />




          <button

            type="submit"

            className="w-full bg-[#7b1e1e] text-white py-3 rounded-full hover:bg-[#5e1515]"

          >

            Continue To Payment

          </button>



        </form>


      </div>


    </div>

  );

}