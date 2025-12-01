
import React from 'react'
import Navbar from '../components/navbar'
import SingleSeaterSofa from '../assets/images/Rocket single seater 1.png'
import table from '../assets/images/Mask group (1).png'
import sofa from '../assets/images/Mask group.png'
import img1 from '../assets/images/Mask group (2).png'
import img2 from '../assets/images/Mask group (3).png'
import img3 from '../assets/images/Mask group (4).png'
import img4 from '../assets/images/Mask group (5).png'
import AstgardSofa from '../assets/images/Asgaard sofa 1.png'
import sec5img1 from '../assets/images/Rectangle 13.png'
import sec5img2 from '../assets/images/Rectangle 14.png'
import sec5img3 from '../assets/images/Rectangle 15.png'
import clock from '../assets/icons/Group.svg'
import calender from '../assets/icons/Vector (1).svg'
import sec6bg from '../assets/images/Group43.png'
import Footer from '../components/footer'

const Home: React.FC = () => {
  return (
    <>
      <div className='bg-[#FBEBB5]'>
        <Navbar />

        {/* 1st Section */}
        <div className='flex flex-col-reverse md:flex-row justify-end items-center gap-5 md:gap-30 p-[20px] h-auto lg:h-[740px] text-center md:text-left'>
          <div>
            <h1 className='text-black font-medium text-[30px] md:text-[40px] lg:text-6xl font-poppins'>
              Rocket single <br /> seater
            </h1>
            <br />
            <div className='flex flex-col'>
              <a className='text-black font-medium text-2xl underline underline-offset-8'>Shop Now</a>
            </div>
          </div>

          <img
            className='h-[250px] md:h-[400px] lg:h-[700px]'
            src={SingleSeaterSofa}
          />
        </div>
      </div>

      {/* 2nd Section */}
      <div className='bg-[#FAF4F4] flex flex-col md:flex-row justify-start items-center gap-14 px-6 md:px-24 py-16 text-center md:text-left'>
        <div className='flex flex-col items-center md:items-start'>
          <img src={table} />
          <h1 className='text-black font-medium text-[36px] font-poppins'>Side Table</h1>
          <a className='text-black font-medium font-poppins text-[24px] underline underline-offset-8'>
            View More
          </a>
        </div>

        <div className='flex flex-col items-center md:items-start'>
          <img src={sofa} />
          <h1 className='text-black font-medium text-[36px] font-poppins'>Side Table</h1>
          <a className='text-black font-medium text-[24px] font-poppins underline underline-offset-8'>
            View More
          </a>
        </div>
      </div>

      {/* 3rd Section */}
      <div className='bg-[#FFFFFF] p-6 md:p-16'>
        <h1 className='text-black font-medium text-[36px] font-poppins text-center pb-3'>
          Tops Picks For You
        </h1>
        <p className='text-[#9F9F9F] font-medium text-[16px] font-poppins text-center'>
          Find a bright ideal to suit your taste with our great selection of suspension, floor and table lights.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-10 pb-16 text-center'>
          <div>
            <img src={img1} />
            <p className='text-black font-[400] text-[16px] font-poppins pb-3'>
              Trenton modular sofa_3
            </p>
            <b className='text-black font-medium text-[24px] font-poppins'>
              Rs. 25,000.00
            </b>
          </div>

          <div>
            <img src={img2} />
            <p className='text-black font-[400] text-[16px] font-poppins pb-3'>
              Granite dining table with <br /> dining chair
            </p>
            <b className='text-black font-medium text-[24px] font-poppins'>
              Rs. 25,000.00
            </b>
          </div>

          <div>
            <img src={img3} />
            <p className='text-black font-[400] text-[16px] font-poppins pb-3'>
              Outdoor bar table and <br /> stool
            </p>
            <b className='text-black font-medium text-[24px] font-poppins'>
              Rs. 25,000.00
            </b>
          </div>

          <div>
            <img src={img4} />
            <p className='text-black font-[400] text-[16px] font-poppins pb-3'>
              Plain console with teak <br /> mirror
            </p>
            <b className='text-black font-medium text-[24px] font-poppins'>
              Rs. 25,000.00
            </b>
          </div>
        </div>

        <a className='text-black font-medium text-2xl underline underline-offset-8 text-center flex justify-center'>
          View More
        </a>
      </div>

      {/* 4th Section */}
      <div className='bg-[#FFF9E5] flex flex-col md:flex-row justify-start items-center space-x-0 md:space-x-20 p-6 md:p-0 text-center md:text-left'>
        <img className='h-[300px] md:h-[350px] lg:h-[600px]' src={AstgardSofa} />

        <div>
          <p className='text-black font-medium text-[24px] font-poppins text-center md:text-left'>
            New Arrival
          </p>
          <h1 className='text-black font-[700] text-[48px] font-poppins'>
            Asgaard Sofa
          </h1>
          <br />
          <button className='text-black font-[400] text-[20px] py-3 text-center border-2 border-black w-full'>
            Order Now
          </button>
        </div>
      </div>

      {/* 5th Section */}
      <div className='bg-[#FFFFFF] p-6 md:p-16'>
        <h1 className='text-black font-medium text-[36px] font-poppins text-center pb-3'>
          Our Blogs
        </h1>
        <p className='text-[#9F9F9F] font-medium text-[16px] font-poppins text-center'>
          Find a bright ideal to suit your taste with our great selection
        </p>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 pt-16 pb-16 text-center'>
          {[sec5img1, sec5img2, sec5img3].map((img, index) => (
            <div key={index}>
              <img className='pb-5 w-full' src={img} />

              <p className='text-black font-[400] text-[20px] font-poppins pb-3'>
                Going all-in with millennial design
              </p>

              <a className='text-black font-medium text-2xl underline underline-offset-8 flex justify-center pb-6'>
                Read More
              </a>

              <div className='flex justify-center gap-5'>
                <div className='flex gap-2 items-center'>
                  <img src={clock} />
                  <p className='text-black font-[300] text-[16px] font-poppins'>5 min</p>
                </div>
                <div className='flex gap-2 items-center'>
                  <img src={calender} />
                  <p className='text-black font-[300] text-[16px] font-poppins'>12th Oct 2022</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <a className='text-black font-medium text-2xl underline underline-offset-8 text-center flex justify-center'>
          View All Post
        </a>
      </div>

      {/* 6th Section */}
      <div
        className='bg-cover bg-center h-[400px] w-full flex flex-col justify-center items-center'
        style={{ backgroundImage: `url(${sec6bg})` }}
      >
        <h1 className='text-black font-[700] text-[60px] max-sm:text-[30px] font-poppins text-center'>
          Our Instagram
        </h1>
        <p className='text-black font-[400] text-[20px] font-poppins text-center pb-3'>
          Follow our store on Instagram
        </p>
        <button className='bg-[#FAF4F4] px-16 py-3 rounded-full drop-shadow-2xl shadow-black text-black font-[400] text-[20px] font-poppins'>
          Follow Us
        </button>
      </div>

      <Footer />
    </>
  )
}

export default Home
