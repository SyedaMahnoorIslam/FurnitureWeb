// import React from 'react'
// import Navbar from '../components/navbar'
// import bg from '../assets/images/Rectangle1.png'
// import logo from '../assets/icons/Meubel House_Logos-05.svg'
// import arrow from '../assets/icons/Vector (2).svg'
// import ReturnPolicy from '../components/return-policy'
// import Footer from '../components/footer'
// import AsgaardSofa from '../assets/images/Asgaard sofa 1.png'
// import Delete from '../assets/icons/ant-design_delete-filled.svg'

// const Cart: React.FC = () => {
//     return (
//         <>
//             {/* Top Banner */}
//             <Navbar/>
//             <div
//                 className="bg-cover bg-center w-full flex flex-col justify-center items-center py-12"
//                 style={{ backgroundImage: `url(${bg})` }}
//             >
//                 <img src={logo} />
//                 <h1 className="text-black font-[500] text-[48px] max-sm:text-[30px] font-poppins text-center pb-3">
//                     Cart
//                 </h1>
//                 <div className="flex flex-row gap-2 justify-center items-center">
//                     <p className="text-black font-[500] text-[16px] font-poppins pb-3">Home</p>
//                     <img className="pb-3" src={arrow} />
//                     <p className="text-black font-[300] text-[16px] font-poppins pb-3">Cart</p>
//                 </div>
//             </div>

//             {/* Cart Section */}
//             <div className='flex flex-col lg:flex-row items-start p-5 md:p-10 lg:p-20 gap-10 w-full'>

//                 {/* LEFT SIDE */}
//                 <div className='flex flex-col gap-10 w-full lg:w-[70%] px-2 md:px-5'>

//                     {/* Header Row */}
//                     <div className='flex justify-between items-center bg-[#FBEBB5] h-14 px-4 text-center rounded-md
//                     text-[14px] md:text-[16px]'>
//                         <p className='w-20'></p>
//                         <p className='text-[#9F9F9F] font-[400] font-poppins w-24 text-center'>Product</p>
//                         <p className='text-[#9F9F9F] font-[400] font-poppins w-20 text-center'>Price</p>
//                         <p className='text-black font-[400] font-poppins w-20 text-center'>Quantity</p>
//                         <p className='text-black font-[400] font-poppins w-28 text-center hidden sm:block'>Sub Total</p>
//                         <p className='w-8'></p>
//                     </div>

//                     {/* Product Row */}
//                     <div className='flex justify-between items-center px-4'>
//                         <div className='bg-[#FBEBB5] h-16 w-16 rounded-md flex justify-center items-center'>
//                             <img src={AsgaardSofa} />
//                         </div>

//                         <p className='text-[#9F9F9F] font-[400] text-[14px] md:text-[16px] font-poppins w-24 text-center'>
//                             Asgaard Sofa
//                         </p>

//                         <p className='text-[#9F9F9F] font-[400] text-[14px] md:text-[16px] font-poppins w-20 text-center'>
//                             Rs. 250,000.00
//                         </p>

//                         <div className='h-8 w-8 border border-black rounded-md flex justify-center items-center'>
//                             1
//                         </div>

//                         <p className='text-black font-[400] text-[14px] md:text-[16px] font-poppins w-28 text-center hidden sm:block'>
//                             Rs. 250,000.00
//                         </p>

//                         <img className='w-6 cursor-pointer' src={Delete} />
//                     </div>
//                 </div>

//                 {/* RIGHT SIDE TOTAL BOX */}
//                 <div className='bg-[#FFF9E5] h-auto w-full sm:w-[300px] flex flex-col justify-evenly p-6 rounded-lg'>
//                     <h1 className="text-black font-[600] text-[28px] md:text-[32px] font-poppins text-center pb-3">
//                         Cart Totals
//                     </h1>

//                     <div className='flex flex-row justify-between'>
//                         <div className='flex flex-col gap-5'>
//                             <p className='text-black font-[500] text-[16px] font-poppins'>SubTotal</p>
//                             <p className='text-black font-[500] text-[16px] font-poppins'>Total</p>
//                         </div>

//                         <div className='flex flex-col gap-5'>
//                             <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>Rs. 250,000.00</p>
//                             <p className='text-[#B88E2F] font-[500] text-[20px] font-poppins'>Rs. 250,000.00</p>
//                         </div>
//                     </div>

//                     <button className="py-2 w-[70%] sm:w-[60%] border border-black rounded-lg text-black font-[400] text-[18px] font-poppins mx-auto mt-4">
//                         Check Out
//                     </button>
//                 </div>
//             </div>

//             <ReturnPolicy />
//             <Footer />
//         </>
//     )
// }

// export default Cart
import React, { useState } from "react";
import Navbar from "../components/navbar";
import bg from "../assets/images/Rectangle1.png";
import logo from "../assets/icons/Meubel House_Logos-05.svg";
import arrow from "../assets/icons/Vector (2).svg";
import ReturnPolicy from "../components/return-policy";
import Footer from "../components/footer";
import AsgaardSofa from "../assets/images/Asgaard sofa 1.png";
import DeleteIcon from "../assets/icons/ant-design_delete-filled.svg";
import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

const Cart: React.FC = () => {
  const navigate = useNavigate();

  // 🟢 Sample cart items (aap context/API se fetch kar sakte ho)
  const [cartItems, setCartItems] = useState<Product[]>([
    { id: 1, name: "Asgaard Sofa", price: 250000, qty: 1, image: AsgaardSofa },
    { id: 2, name: "Trenton Sofa", price: 120000, qty: 2, image: AsgaardSofa },
  ]);

  const incrementQty = (id: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrementQty = (id: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal; // yahan shipping/tax add kar sakte ho

  return (
    <>
      <Navbar />

      {/* Top Banner */}
      <div
        className="bg-cover bg-center w-full flex flex-col justify-center items-center py-12"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <img src={logo} />
        <h1 className="text-black font-[500] text-[48px] max-sm:text-[30px] font-poppins text-center pb-3">
          Cart
        </h1>
        <div className="flex flex-row gap-2 justify-center items-center">
          <p className="text-black font-[500] text-[16px] font-poppins pb-3">Home</p>
          <img className="pb-3" src={arrow} />
          <p className="text-black font-[300] text-[16px] font-poppins pb-3">Cart</p>
        </div>
      </div>

      {/* Cart Section */}
      <div className="flex flex-col lg:flex-row items-start p-5 md:p-10 lg:p-20 gap-10 w-full">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-10 w-full lg:w-[70%] px-2 md:px-5">
          {/* Header Row */}
          <div className="flex justify-between items-center bg-[#FBEBB5] h-14 px-4 text-center rounded-md text-[14px] md:text-[16px]">
            <p className="w-20"></p>
            <p className="text-[#9F9F9F] font-[400] font-poppins w-24 text-center">Product</p>
            <p className="text-[#9F9F9F] font-[400] font-poppins w-20 text-center">Price</p>
            <p className="text-black font-[400] font-poppins w-20 text-center">Quantity</p>
            <p className="text-black font-[400] font-poppins w-28 text-center hidden sm:block">Sub Total</p>
            <p className="w-8"></p>
          </div>

          {/* Product Rows */}
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500 py-10">Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center px-4 py-2">
                <div className="bg-[#FBEBB5] h-16 w-16 rounded-md flex justify-center items-center">
                  <img src={item.image} alt={item.name} className="w-14 h-14 object-cover" />
                </div>

                <p className="text-[#9F9F9F] font-[400] text-[14px] md:text-[16px] font-poppins w-24 text-center">
                  {item.name}
                </p>

                <p className="text-[#9F9F9F] font-[400] text-[14px] md:text-[16px] font-poppins w-20 text-center">
                  Rs. {item.price.toLocaleString()}
                </p>

                <div className="flex gap-2 justify-center items-center w-20">
                  <button
                    className="border px-2 rounded-md"
                    onClick={() => decrementQty(item.id)}
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    className="border px-2 rounded-md"
                    onClick={() => incrementQty(item.id)}
                  >
                    +
                  </button>
                </div>

                <p className="text-black font-[400] text-[14px] md:text-[16px] font-poppins w-28 text-center hidden sm:block">
                  Rs. {(item.price * item.qty).toLocaleString()}
                </p>

                <img
                  className="w-6 cursor-pointer"
                  src={DeleteIcon}
                  onClick={() => removeItem(item.id)}
                />
              </div>
            ))
          )}
        </div>

        {/* RIGHT SIDE TOTAL BOX */}
        <div className="bg-[#FFF9E5] h-auto w-full sm:w-[300px] flex flex-col justify-evenly p-6 rounded-lg">
          <h1 className="text-black font-[600] text-[28px] md:text-[32px] font-poppins text-center pb-3">
            Cart Totals
          </h1>

          <div className="flex flex-row justify-between">
            <div className="flex flex-col gap-5">
              <p className="text-black font-[500] text-[16px] font-poppins">SubTotal</p>
              <p className="text-black font-[500] text-[16px] font-poppins">Total</p>
            </div>

            <div className="flex flex-col gap-5">
              <p className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">
                Rs. {subtotal.toLocaleString()}
              </p>
              <p className="text-[#B88E2F] font-[500] text-[20px] font-poppins">
                Rs. {total.toLocaleString()}
              </p>
            </div>
          </div>

          <button
            className="py-2 w-[70%] sm:w-[60%] border border-black rounded-lg text-black font-[400] text-[18px] font-poppins mx-auto mt-4"
            onClick={() => navigate("/checkout")}
            disabled={cartItems.length === 0}
          >
            Check Out
          </button>
        </div>
      </div>

      <ReturnPolicy />
      <Footer />
    </>
  );
};

export default Cart;
