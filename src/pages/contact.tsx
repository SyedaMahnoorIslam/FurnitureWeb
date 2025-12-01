import React from 'react'
import Navbar from '../components/navbar'
import bg from '../assets/images/Rectangle1.png'
import logo from '../assets/icons/Meubel House_Logos-05.svg'
import arrow from '../assets/icons/Vector (2).svg'
import ReturnPolicy from '../components/return-policy'
import Footer from '../components/footer'
import phone from '../assets/icons/bxs_phone.svg'
import clock from '../assets/icons/bi_clock-fill.svg'
import location from '../assets/icons/Vector (5).svg'

const Contact: React.FC = () => {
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
                    Contact
                </h1>
                <div className="flex flex-row gap-2 justify-center items-center">
                    <p className="text-black font-[500] text-[16px] font-poppins pb-3">Home</p>
                    <img className="pb-3" src={arrow} />
                    <p className="text-black font-[300] text-[16px] font-poppins pb-3">Contact</p>
                </div>
            </div>

            {/* Heading */}
            <h1 className="text-black font-medium text-[36px] font-poppins text-center mt-14 max-md:text-[28px]">
                Get In Touch With Us
            </h1>

            <p className="text-[#9F9F9F] font-medium text-[16px] font-poppins text-center px-4">
                For More Information About Our Product & Services. Please Feel Free To Drop Us
                <br className="max-sm:hidden" />
                An Email. Our Staff Always Be There To Help You Out. Do Not Hesitate!
            </p>

            {/* Contact Section */}
            <div className="flex max-lg:flex-col max-lg:items-center justify-evenly gap-10 p-20 max-md:p-10 w-full">

                {/* Left */}
                <div className="flex flex-col gap-8 w-[350px] max-md:w-[90%]">

                    {/* Address */}
                    <div className="flex flex-row gap-4">
                        <img src={location} />
                        <div>
                            <h1 className="text-black font-[500] text-[22px] font-poppins">Address</h1>
                            <p className="text-black text-[16px] font-poppins">
                                236 5th SE Avenue, New<br />York NY10000, United<br />States
                            </p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-row gap-4">
                        <img src={phone} />
                        <div>
                            <h1 className="text-black font-[500] text-[22px] font-poppins">Phone</h1>
                            <p className="text-black text-[16px] font-poppins">
                                Mobile: +(84) 546-6789<br />
                                Hotline: +(84) 456-6789
                            </p>
                        </div>
                    </div>

                    {/* Working Hours */}
                    <div className="flex flex-row gap-4">
                        <img src={clock} />
                        <div>
                            <h1 className="text-black font-[500] text-[22px] font-poppins">Working Hours</h1>
                            <p className="text-black text-[16px] font-poppins">
                                Monday–Friday: 9:00 - 22:00<br />
                                Saturday–Sunday: 9:00 - 21:00
                            </p>
                        </div>
                    </div>

                </div>

                {/* Right – Form */}
                <div className="flex flex-col gap-4 w-[450px] max-lg:w-[400px] max-md:w-[90%]">

                    <label className="text-black font-[500] text-[16px] font-poppins">Your Name</label>
                    <input className="h-12 w-full px-3 border border-black rounded-md text-[#9F9F9F]" type="text" value="abc" />

                    <label className="text-black font-[500] text-[16px] font-poppins">Email address</label>
                    <input className="h-12 w-full px-3 border border-black rounded-md text-[#9F9F9F]" type="email" value="abc@gmail.com" />

                    <label className="text-black font-[500] text-[16px] font-poppins">Subject</label>
                    <input className="h-12 w-full px-3 border border-black rounded-md text-[#9F9F9F]" value="This is Optional" />

                    <label className="text-black font-[500] text-[16px] font-poppins">Message</label>
                    <textarea className="h-24 w-full px-3 border border-black rounded-md text-[#9F9F9F] resize-none" value="Hi! I'd like to talk about" />

                    <button className="py-2 w-[60%] max-md:w-[80%] border border-black rounded-lg text-black font-[400] text-[20px] font-poppins  mt-2">
                        Submit
                    </button>

                </div>
            </div>

            <ReturnPolicy />
            <Footer />
        </>
    )
}

export default Contact
