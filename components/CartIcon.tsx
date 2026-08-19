"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";


export default function CartIcon(){

const {cart}=useCart();


const totalItems = cart.reduce(
(sum,item)=>sum + item.quantity,
0
);


return (

<Link
href="/cart"
className="relative flex items-center gap-2 text-[#7b1e1e] font-semibold"
>

<span className="text-2xl">
🛒
</span>


<span>
Cart
</span>



{
totalItems > 0 && (

<span
className="absolute -top-3 -right-3 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
>

{totalItems}

</span>

)
}



</Link>

);

}