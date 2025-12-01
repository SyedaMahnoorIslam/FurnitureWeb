import React from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/navbar'
import bg from '../assets/images/Rectangle1.png'
import logo from '../assets/icons/Meubel House_Logos-05.svg'
import arrow from '../assets/icons/Vector (2).svg'
import img1 from '../assets/images/Mask group (2).png'
import img2 from '../assets/images/Mask group (3).png'
import img3 from '../assets/images/Mask group (4).png'
import img4 from '../assets/images/Mask group (5).png'
import Footer from '../components/footer'
import filter from '../assets/icons/Vector (4).svg'
import show from '../assets/icons/Vector (3).svg'
import viewListing from '../assets/icons/bi_view-list.svg'
import ReturnPolicy from '../components/return-policy'

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { id: 1, name: 'Trenton modular sofa_3', price: 'Rs. 25,000.00', image: img1 },
  { id: 2, name: 'Granite dining table with dining chair', price: 'Rs. 25,000.00', image: img2 },
  { id: 3, name: 'Outdoor bar table and stool', price: 'Rs. 25,000.00', image: img3 },
  { id: 4, name: 'Plain console with teak mirror', price: 'Rs. 25,000.00', image: img4 },
   { id: 5, name: 'Trenton modular sofa_3', price: 'Rs. 25,000.00', image: img1 },
  { id: 6, name: 'Granite dining table with dining chair', price: 'Rs. 25,000.00', image: img2 },
  { id: 7, name: 'Outdoor bar table and stool', price: 'Rs. 25,000.00', image: img3 },
  { id: 8, name: 'Plain console with teak mirror', price: 'Rs. 25,000.00', image: img4 }, { id: 1, name: 'Trenton modular sofa_3', price: 'Rs. 25,000.00', image: img1 },
  { id: 9, name: 'Granite dining table with dining chair', price: 'Rs. 25,000.00', image: img2 },
  { id: 10, name: 'Outdoor bar table and stool', price: 'Rs. 25,000.00', image: img3 },
  { id: 11, name: 'Plain console with teak mirror', price: 'Rs. 25,000.00', image: img4 }, { id: 1, name: 'Trenton modular sofa_3', price: 'Rs. 25,000.00', image: img1 },
  { id: 12, name: 'Granite dining table with dining chair', price: 'Rs. 25,000.00', image: img2 },
  { id: 13, name: 'Outdoor bar table and stool', price: 'Rs. 25,000.00', image: img3 },
  { id: 14, name: 'Plain console with teak mirror', price: 'Rs. 25,000.00', image: img4 },
]

const Shop: React.FC = () => {
  const navigate = useNavigate();

  const handleProductClick = (product: Product) => {
    navigate('/singleProduct', { state: product });
  }

  return (
    <>
      <Navbar />
      {/* 1st Section */}
      <div
        className='bg-cover bg-center h-auto w-full flex flex-col justify-center items-center py-12'
        style={{ backgroundImage: `url(${bg})` }}>
        <img className='' src={logo} />
        <h1 className='text-black font-[700] text-[60px] max-sm:text-[30px] font-poppins text-center pb-3'>
          Shop
        </h1>
        <div className='flex flex-row gap-2 justify-center items-center'>
          <p className='text-black font-[500] text-[16px] font-poppins text-center pb-3'>Home</p>
          <img className='pb-3' src={arrow} />
          <p className='text-black font-[300] text-[16px] font-poppins text-center pb-3'>Shop</p>
        </div>
      </div>

      {/* Section 2 */}
      <div className='bg-[#FAF4F4] h-12 w-full flex flex-row justify-between items-center gap-3 px-14'>
        <div className='flex flex-row justify-center items-center gap-3'>
          <img src={filter}/>
          <p className='text-black font-[400] text-[20px] font-poppins'>Filter</p>
          <img src={show}/>
          <img src={viewListing}/>
          <div className='w-0.5 h-6 bg-[#9F9F9F]'></div>
          <p className='text-black font-[400] text-[16px] font-poppins'>Showing 1–16 of 32 results</p>
        </div>
        <div className='flex flex-row justify-center items-center gap-3'>
          <p className='text-black font-[400] text-[16px] font-poppins'>Show</p>
          <input className='w-8 h-8 text-center text-[#9F9F9F]' type="number" value={16} readOnly />
          <p className='text-black font-[400] text-[16px] font-poppins'>Sort by</p>
          <input className='w-18 h-8 text-start text-[#9F9F9F] px-3' type='text' value={'Default'} readOnly />
        </div>
      </div>

      {/* Products Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-10 pb-16 text-center px-10'>
        {products.map((product) => (
          <div key={product.id} className='cursor-pointer' onClick={() => handleProductClick(product)}>
            <img src={product.image} className='mx-auto'/>
            <p className='text-black font-[400] text-[16px] font-poppins pb-3'>{product.name}</p>
            <b className='text-black font-medium text-[24px] font-poppins'>{product.price}</b>
          </div>
        ))}
      </div>

      {/* Pagination Section */}
      <div className='flex flex-row justify-center items-center gap-8 py-8'>
        <div className='bg-[#FBEBB5] h-10 w-10 rounded-md py-2'>
          <p className='text-center text-black '>1</p>
        </div>
        <div className='bg-[#FFF9E5] h-10 w-10 rounded-md py-2'>
          <p className='text-center text-black'>2</p>
        </div>
        <div className='bg-[#FFF9E5] h-10 w-10 rounded-md py-2'>
          <p className='text-center text-black'>3</p>
        </div>
        <div className='bg-[#FFF9E5] h-10 w-14 rounded-md py-2'>
          <p className='text-center text-black'>Next</p>
        </div>
      </div>

      <ReturnPolicy />
      <Footer />
    </>
  )
}

export default Shop
