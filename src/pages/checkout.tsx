
// import React from 'react'
// import Navbar from '../components/navbar'
// import bg from '../assets/images/Rectangle1.png'
// import logo from '../assets/icons/Meubel House_Logos-05.svg'
// import arrow from '../assets/icons/Vector (2).svg'
// import ReturnPolicy from '../components/return-policy'
// import Footer from '../components/footer'
// import circle from '../assets/icons/Ellipse 1.svg'

// const CheckOut: React.FC = () => {
//     return (
//         <>
//             <Navbar />

//             {/* 1st Section */}
//             <div
//                 className='bg-cover bg-center w-full flex flex-col justify-center items-center py-12'
//                 style={{ backgroundImage: `url(${bg})` }}
//             >
//                 <img src={logo} />
//                 <h1 className='text-black font-[500] text-[48px] max-sm:text-[30px] font-poppins text-center pb-3'>
//                     Checkout
//                 </h1>
//                 <div className='flex flex-row gap-2 justify-center items-center'>
//                     <p className='text-black font-[500] text-[16px] font-poppins text-center pb-3'>
//                         Home
//                     </p>
//                     <img className='pb-3' src={arrow} />
//                     <p className='text-black font-[300] text-[16px] font-poppins text-center pb-3'>
//                         Checkout
//                     </p>
//                 </div>
//             </div>

//             {/* 2nd Section */}
//             <div className='flex max-lg:flex-col max-lg:items-center justify-evenly gap-10 p-20 max-md:p-10'>

//                 {/* Right */}
//                 <div className='flex flex-col gap-4 w-[350px] max-xl:w-[320px] max-lg:w-full'>

//                     <div className='flex flex-row max-sm:flex-col gap-4 w-full'>
//                         <div className='w-full'>
//                             <label className='text-black font-[500] text-[16px] font-poppins'>
//                                 First Name
//                             </label>
//                             <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />
//                         </div>

//                         <div className='w-full'>
//                             <label className='text-black font-[500] text-[16px] font-poppins'>
//                                 Last Name
//                             </label>
//                             <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />
//                         </div>
//                     </div>

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Company Name (Optional)
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

//                     {/* Country Dropdown */}
//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Country / Region
//                     </label>
//                     <select className='h-12 w-full px-2 text-[#9F9F9F] border border-black rounded-md'>
//                         <option>Pakistan</option>
//                         <option>India</option>
//                         <option>UAE</option>
//                         <option>UK</option>
//                         <option>USA</option>
//                     </select>

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Street address
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Town / City
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

//                     {/* Province Dropdown */}
//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Province
//                     </label>
//                     <select className='h-12 w-full px-2 text-[#9F9F9F] border border-black rounded-md'>
//                         <option>Punjab</option>
//                         <option>Sindh</option>
//                         <option>KPK</option>
//                         <option>Balochistan</option>
//                         <option>Gilgit Baltistan</option>
//                     </select>

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Zip Code
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Phone
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

//                     <label className='text-black font-[500] text-[16px] font-poppins'>
//                         Email address
//                     </label>
//                     <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />
//                 </div>

//                 {/* Left */}
//                 <div className='flex flex-col gap-4 w-[500px] max-lg:w-[400px] max-sm:w-full'>
//                     <div className='flex flex-row justify-between'>
//                         <div className='flex flex-col gap-2'>
//                             <h1 className='text-black font-[500] text-[24px] font-poppins'>Product</h1>
//                             <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>
//                                 Asgaard Sofa <strong className='text-black'>x 1</strong>
//                             </p>
//                             <p className='text-black font-[400] text-[16px] font-poppins'>Sub Total</p>
//                             <p className='text-black font-[400] text-[16px] font-poppins'>Total</p>
//                         </div>

//                         <div className='flex flex-col gap-2'>
//                             <h1 className='text-black font-[500] text-[24px] font-poppins'>Product</h1>
//                             <p className='text-black font-[400] text-[16px] font-poppins'>Rs. 250,000.00</p>
//                             <p className='text-black font-[400] text-[16px] font-poppins'>Rs. 250,000.00</p>
//                             <p className='text-[#B88E2F] font-[700] text-[24px] font-poppins'>Rs. 250,000.00</p>
//                         </div>
//                     </div>

//                     <div className='bg-[#D9D9D9] h-0.5 w-full'></div>

//                     <div className='flex flex-col gap-5'>
//                         <div className='flex flex-row gap-4'>
//                             <img src={circle} />
//                             <p className='text-black font-[400] text-[16px] font-poppins'>Direct Bank Transfer</p>
//                         </div>

//                         <p className='text-[#D9D9D9] font-[300] text-[16px] font-poppins'>
//                             Make your payment directly into our bank account. Please use<br />
//                             your Order ID as the payment reference. Your order will not be<br />
//                             shipped until the funds have cleared.
//                         </p>

//                         <div className='flex flex-row gap-2 items-center'>
//                             <input
//                                 type='checkbox'
//                                 className='w-4 h-4 rounded-full border-2 border-[#D9D9D9] appearance-none checked:bg-black cursor-pointer'
//                             />
//                             <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>Direct Bank Transfer</p>
//                         </div>

//                         <div className='flex flex-row gap-2 items-center'>
//                             <input
//                                 type='checkbox'
//                                 className='w-4 h-4 rounded-full border-2 border-[#D9D9D9] appearance-none checked:bg-black cursor-pointer'
//                             />
//                             <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>Cash on Delivery</p>
//                         </div>

//                         <p className='text-black font-[300] text-[16px] font-poppins'>
//                             Your personal data will be used to support your experience<br />
//                             throughout this website, and for purposes described in our <b className='font-[600]'>privacy policy.</b>
//                         </p>

//                         <button className='py-2 w-[60%] max-md:w-[80%] border border-black rounded-lg text-black font-[400] text-[20px] font-poppins mx-auto mt-2'>
//                             Place Order
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Footer Section */}
//             <ReturnPolicy />
//             <Footer />
//         </>
//     )
// }

// export default CheckOut
import React, { useState } from "react";
import Navbar from "../components/navbar";
import bg from "../assets/images/Rectangle1.png";
import logo from "../assets/icons/Meubel House_Logos-05.svg";
import arrow from "../assets/icons/Vector (2).svg";
import ReturnPolicy from "../components/return-policy";
import Footer from "../components/footer";
import circle from "../assets/icons/Ellipse 1.svg";
import AsgaardSofa from "../assets/images/Asgaard sofa 1.png";

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

const Checkout: React.FC = () => {
  // Sample cart items (aap Cart se pass kar sakte ho props ya context se)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: "Asgaard Sofa", price: 250000, qty: 1, image: AsgaardSofa },
    { id: 2, name: "Trenton Sofa", price: 120000, qty: 2, image: AsgaardSofa },
  ]);

  const [showPopup, setShowPopup] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal; // Shipping/tax add kar sakte ho

  const handlePlaceOrder = () => {
    // Show congratulation popup
    setShowPopup(true);
    // Reset cart
    setCartItems([]);
  };

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <div
        className="bg-cover bg-center w-full flex flex-col justify-center items-center py-12"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <img src={logo} />
        <h1 className="text-black font-[500] text-[48px] max-sm:text-[30px] font-poppins text-center pb-3">
          Checkout
        </h1>
        <div className="flex flex-row gap-2 justify-center items-center">
          <p className="text-black font-[500] text-[16px] font-poppins text-center pb-3">
            Home
          </p>
          <img className="pb-3" src={arrow} />
          <p className="text-black font-[300] text-[16px] font-poppins text-center pb-3">
            Checkout
          </p>
        </div>
      </div>

      {/* Checkout Section */}
      <div className="flex max-lg:flex-col max-lg:items-center justify-evenly gap-10 p-20 max-md:p-10">
        {/* Right: Billing Form */}
        <div className="flex flex-col gap-4 w-[350px] max-xl:w-[320px] max-lg:w-full">
          <div className="flex flex-row max-sm:flex-col gap-4 w-full">
            <div className="w-full">
              <label className="text-black font-[500] text-[16px] font-poppins">
                First Name
              </label>
              <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />
            </div>

            <div className="w-full">
              <label className="text-black font-[500] text-[16px] font-poppins">
                Last Name
              </label>
              <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />
            </div>
          </div>

          <label className="text-black font-[500] text-[16px] font-poppins">
            Company Name (Optional)
          </label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />

          <label className="text-black font-[500] text-[16px] font-poppins">
            Country / Region
          </label>
          <select className="h-12 w-full px-2 text-[#9F9F9F] border border-black rounded-md">
            <option>Pakistan</option>
            <option>India</option>
            <option>UAE</option>
            <option>UK</option>
            <option>USA</option>
          </select>

          <label className="text-black font-[500] text-[16px] font-poppins">Street address</label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />

          <label className="text-black font-[500] text-[16px] font-poppins">Town / City</label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />

          <label className="text-black font-[500] text-[16px] font-poppins">Province</label>
          <select className="h-12 w-full px-2 text-[#9F9F9F] border border-black rounded-md">
            <option>Punjab</option>
            <option>Sindh</option>
            <option>KPK</option>
            <option>Balochistan</option>
            <option>Gilgit Baltistan</option>
          </select>

          <label className="text-black font-[500] text-[16px] font-poppins">Zip Code</label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />

          <label className="text-black font-[500] text-[16px] font-poppins">Phone</label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />

          <label className="text-black font-[500] text-[16px] font-poppins">Email address</label>
          <input className="h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md" />
        </div>

        {/* Left: Order Summary */}
        <div className="flex flex-col gap-4 w-[500px] max-lg:w-[400px] max-sm:w-full">
          <div className="flex flex-row justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-black font-[500] text-[24px] font-poppins">Product</h1>
              {cartItems.length === 0 ? (
                <p className="text-gray-500 font-[400]">No items in cart</p>
              ) : (
                cartItems.map((item) => (
                  <p key={item.id} className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">
                    {item.name} <strong className="text-black">x {item.qty}</strong>
                  </p>
                ))
              )}
              <p className="text-black font-[400] text-[16px] font-poppins">Sub Total</p>
              <p className="text-black font-[400] text-[16px] font-poppins">Total</p>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-black font-[500] text-[24px] font-poppins">Price</h1>
              {cartItems.length !== 0 &&
                cartItems.map((item) => (
                  <p key={item.id} className="text-black font-[400] text-[16px] font-poppins">
                    Rs. {(item.price * item.qty).toLocaleString()}
                  </p>
                ))}
              <p className="text-black font-[400] text-[16px] font-poppins">Rs. {subtotal.toLocaleString()}</p>
              <p className="text-[#B88E2F] font-[700] text-[24px] font-poppins">Rs. {total.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-[#D9D9D9] h-0.5 w-full"></div>

          <div className="flex flex-col gap-5 mt-4">
            <div className="flex flex-row gap-4">
              <img src={circle} />
              <p className="text-black font-[400] text-[16px] font-poppins">Direct Bank Transfer</p>
            </div>

            <p className="text-[#D9D9D9] font-[300] text-[16px] font-poppins">
              Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared.
            </p>

            <div className="flex flex-row gap-2 items-center">
              <input type="checkbox" className="w-4 h-4 rounded-full border-2 border-[#D9D9D9] appearance-none checked:bg-black cursor-pointer" />
              <p className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">Direct Bank Transfer</p>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <input type="checkbox" className="w-4 h-4 rounded-full border-2 border-[#D9D9D9] appearance-none checked:bg-black cursor-pointer" />
              <p className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">Cash on Delivery</p>
            </div>

            <p className="text-black font-[300] text-[16px] font-poppins">
              Your personal data will be used to support your experience throughout this website, and for purposes described in our <b className="font-[600]">privacy policy.</b>
            </p>

            <button
              className="py-2 w-[60%] max-md:w-[80%] border border-black rounded-lg text-black font-[400] text-[20px] font-poppins mx-auto mt-2"
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>

      {/* Congratulation Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-[9999] flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-10 rounded-lg flex flex-col items-center gap-4 w-[90%] max-w-md text-center">
            <h2 className="text-2xl font-semibold text-green-700">🎉 Congratulations!</h2>
            <p className="text-gray-700">Your order has been successfully placed.</p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 bg-green-700 text-white px-6 py-2 rounded-md font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <ReturnPolicy />
      <Footer />
    </>
  );
};

export default Checkout;
