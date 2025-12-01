
import React, { useState } from 'react'
import Navbar from '../components/navbar'
import arrow from '../assets/icons/Vector (2).svg'
import img1 from '../assets/images/Outdoor sofa set 2.png'
import img2 from '../assets/images/Outdoor sofa set_2 1.png'
import img3 from '../assets/images/Stuart sofa 1 (1).png'
import img4 from '../assets/images/Maya sofa three seater (1) 1.png'
import asgaardSofa from '../assets/images/Asgaard sofa 1.png'
import star from '../assets/icons/Vector (6).svg'
import halfStar from '../assets/icons/Vector (7).svg'
import Footer from '../components/footer'
import sec2img1 from '../assets/images/Mask group (2).png'
import sec2img2 from '../assets/images/Mask group (3).png'
import sec2img3 from '../assets/images/Mask group (4).png'
import sec2img4 from '../assets/images/Mask group (5).png'
import sofa1 from '../assets/images/Cloud sofa three seater + ottoman_1 1.png'
import sofa2 from '../assets/images/Cloud sofa three seater + ottoman_2 1.png'
import Popup from '../components/popup'
import { useLocation } from 'react-router-dom'
interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}
const SingleProduct = () => {
  const [cartOpen, setCartOpen] = useState(false);
    const location = useLocation();
 const product = location.state as Product;


  //  NEW STATES
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("#816DFA");
  const [qty, setQty] = useState(1);

  const handleAddToCart = () => {
    setCartOpen(true);
  };

  return (
    <>
      <Navbar />
      <div className='px-10 '>

        <div className="flex items-center gap-6 py-10">
          <p className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">Home</p>
          <img className="h-3 w-3 object-contain" src={arrow} alt="arrow" />
          <p className="text-[#9F9F9F] font-[400] text-[16px] font-poppins">Contact</p>
          <img className="h-3 w-3 object-contain" src={arrow} alt="arrow" />
          <div className='h-4 w-[1px] bg-[#9F9F9F]'></div>
          <p className="text-black font-[400] text-[16px] font-poppins">Asgaard Sofa</p>
        </div>


        {/* 2nd section */}
        <div className='flex gap-20 justify-start items-start'>
          {/* left */}
          <div className='flex flex-row justify-between items-center gap-6'>
            <div className='flex flex-col gap-5'>
              {[img1, img2, img3, img4].map((img, i) => (
                <div key={i} className='bg-[#FFF9E5] h-16 w-16 rounded-md flex justify-center items-center'>
                  <img src={img} />
                </div>
              ))}
            </div>

            <div>
              <div className='bg-[#FFF9E5] h-[22rem] w-80 rounded-md flex justify-center items-center'>
                <img src={product.image} />
              </div>
            </div>
          </div>

             {/* Right Details */}
          <div className='flex flex-col'>
            <h1 className='text-black font-[400] text-[42px] font-poppins pb-3'>{product.name}</h1>
            <p className='text-[#9F9F9F] font-[500] text-[24px] font-poppins pb-3'>{product.price}</p>

            {/* Stars */}
            <div className='flex items-center gap-4'>
              <div className='flex gap-1'>
                {[1, 2, 3, 4].map((n) => (
                  <img key={n} className='h-5 w-5 object-contain' src={star} />
                ))}
                <img className='h-5 w-5 object-contain' src={halfStar} />
              </div>
              <div className='h-4 w-[1px] bg-[#9F9F9F]'></div>
              <p className='text-[#9F9F9F] font-[500] text-[16px]'>5 customer reviews</p>
            </div>


            {/* SIZE */}
            <p className='text-[#9F9F9F] font-[500] text-[16px] mt-3'>Size</p>
            <div className='flex flex-row gap-6 mt-3'>
              {["L","XL","XS"].map(size => (
                <div
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-8 w-8 rounded-md flex justify-center items-center cursor-pointer 
                  ${selectedSize === size ? "bg-[#FBEBB5]" : "bg-[#FAF4F4]"}`}
                >
                  {size}
                </div>
              ))}
            </div>

            {/* COLOR */}
            <p className='text-[#9F9F9F] font-[500] text-[16px] mt-3'>Color</p>

            <div className='flex flex-row gap-6 mt-3'>
              {["#816DFA", "#000000", "#CDBA7B"].map(color => (
                <div
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`h-8 w-8 rounded-full cursor-pointer border 
                  ${selectedColor === color ? "border-black" : "border-transparent"}`}
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>

            {/* Quantity + Add to Cart */}
            <div className='flex flex-row gap-8'>
              <button
                className='border border-black h-10 w-24 rounded-md mt-8 flex flex-row justify-evenly items-center'
              >
                <p onClick={() => qty > 1 && setQty(qty - 1)} className='cursor-pointer'>-</p>
                <p>{qty}</p>
                <p onClick={() => setQty(qty + 1)} className='cursor-pointer'>+</p>
              </button>

              <button
                onClick={handleAddToCart}
                className='border border-black h-10 px-6 rounded-md mt-8 '
              >
                Add to Cart
              </button>
            </div>

            <div className='h-[1px] w-auto bg-[#9F9F9F] my-8'></div>

            <div className='flex flex-row gap-6 '>
              <ol className='text-[#9F9F9F] font-[400] text-[16px]'>
                <li>SKU</li><li>Category</li><li>Tags</li><li>Share</li>
              </ol>
              <ol className='text-[#9F9F9F] font-[400] text-[16px]'>
                <li>: SS001</li><li>: Sofas</li><li>: Sofas ,Chair ,Home ,Shop</li><li>: </li>
              </ol>
            </div>
          </div>
        </div>

        <div className='h-[1px] w-auto bg-[#9F9F9F] my-8'></div>
      </div>

      {/* Description Section */}
      <div>
        <div className='flex flex-row justify-center items-center gap-10'>
          <h1 className='text-black font-[400] text-[24px]'>Description</h1>
          <h1 className='text-[#9F9F9F] font-[400] text-[24px]'>Additional Information</h1>
          <h1 className='text-[#9F9F9F] font-[400] text-[24px]'>Review [5]</h1>
        </div>

        <div className='flex flex-col gap-10 justify-center items-center mt-10'>
            <p className='text-[#9F9F9F] font-[400] text-[16px]'>Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and<br /> sound of Marshall, unplugs the chords, and takes the show on the road.</p>
           <p className='text-[#9F9F9F] font-[400] text-[16px]'>Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest<br /> speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange<br /> and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls<br /> to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.</p>
        </div>

        <div className='flex flex-row justify-center items-center gap-8 px-10 py-10'>
          <div className=' bg-[#FFF9E5] h-80 rounded-lg'>
            <img src={sofa2} />
          </div>
          <div className=' bg-[#FFF9E5] rounded-lg h-80'>
            <img src={sofa1} />
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className='bg-[#FFFFFF] p-6 md:p-16'>
        <h1 className='text-black font-medium text-[36px] font-poppins text-center pb-3'>
          Related Products
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-10 pb-16 text-center'>
          {[sec2img1,sec2img2,sec2img3,sec2img4].map((img,i)=>(
            <div key={i}>
              <img src={img}/>
              <p className='text-black font-[400] text-[16px] font-poppins pb-3'>
                Product Name
              </p>
              <b className='text-black font-medium text-[24px] font-poppins'>
                Rs. 25,000.00
              </b>
            </div>
          ))}
        </div>

        <a className='text-black font-medium text-2xl underline underline-offset-8 text-center flex justify-center'>
          View More
        </a>
      </div>

      {/* POPUP WITH DATA */}
      <Popup
      isOpen={cartOpen}
      onClose={() => setCartOpen(false)}
      size={selectedSize}
      color={selectedColor}
      quantity={qty}
      product={{
    name: product.name,
    image: product.image,
    price: parseInt(product.price.replace(/[^0-9]/g, "")), // Rs. 25,000.00 → 25000
  }}
/>


      <Footer />
    </>
  )
}

export default SingleProduct
