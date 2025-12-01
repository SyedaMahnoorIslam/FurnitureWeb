
import React from 'react'
import Footer from '../components/footer'
import ReturnPolicy from '../components/return-policy'
import Navbar from '../components/navbar'
import bg from '../assets/images/Rectangle1.png'
import logo from '../assets/icons/Meubel House_Logos-05.svg'
import arrow from '../assets/icons/Vector (2).svg'
import img1 from '../assets/images/Rectangle 68.png'
import img2 from '../assets/images/Rectangle 68 (1).png'
import img3 from '../assets/images/Rectangle 68 (2).png'
import icon1 from '../assets/icons/Vector (8).svg'
import icon2 from '../assets/icons/Vector (9).svg'
import icon3 from '../assets/icons/ci_tag.svg'
import search from '../assets/icons/akar-icons_search (1).svg'

const Blog: React.FC = () => {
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
                    Blog
                </h1>
                <div className="flex flex-row gap-2 justify-center items-center">
                    <p className="text-black font-[500] text-[16px] font-poppins pb-3">Home</p>
                    <img className="pb-3" src={arrow} />
                    <p className="text-black font-[300] text-[16px] font-poppins pb-3">Blog</p>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div className="flex flex-col lg:flex-row gap-10 justify-start items-start p-10">

                {/* LEFT SIDE */}
                <div className="w-full lg:w-[70%]">

                    {/* Post 1 */}
                    <div>
                        <img src={img1} className="w-full h-auto" />
                        <div className='flex flex-row gap-14 max-sm:gap-5 flex-wrap justify-start items-start py-5'>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon1} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon2} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon3} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                        </div>

                        <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins leading-[26px]'>
                             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                            labore dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc.
                            In nulla posuere  aliquam ultrices. Morbi blandit cursus risus at ultrices mi
                            tempus imperdiet. Libero enim sed  in. Cursus mattis molestie a iaculis at
                            erat. Nibh cras pulvinar mattis nunc sed blandit libero.  elit ullamcorper
                            dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.</p>

                        <a className='text-black font-medium text-sm underline underline-offset-8 flex justify-start pb-6 py-5'>
                            Read More
                        </a>
                    </div>

                    {/* Post 2 */}
                    <div>
                        <img src={img2} className="w-full h-auto" />
                        <div className='flex flex-row gap-14 max-sm:gap-5 flex-wrap justify-start items-start py-5'>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon1} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon2} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon3} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                        </div>

                        <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins leading-[26px]'>
                             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                            labore dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc.
                            In nulla posuere aliquam ultrices. Morbi blandit cursus risus at ultrices mi
                            tempus imperdiet. Libero enim sed in. Cursus mattis molestie a iaculis at
                            erat. Nibh cras pulvinar mattis nunc sed blandit libero. elit ullamcorper
                            dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.
                        </p>

                        <a className='text-black font-medium text-sm underline underline-offset-8 flex justify-start pb-6 py-5'>
                            Read More
                        </a>
                    </div>

                    {/* Post 3 */}
                    <div>
                        <img src={img3} className="w-full h-auto" />
                        <div className='flex flex-row gap-14 max-sm:gap-5 flex-wrap justify-start items-start py-5'>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon1} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon2} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                            <div className='flex flex-row gap-1 justify-center items-center'>
                                <img src={icon3} />
                                <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>check</p>
                            </div>
                        </div>

                        <p className='text-[#9F9F9F] font-[400] text-[16px] font-poppins'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                            labore  dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc.
                            In nulla posuere  aliquam ultrices. Morbi blandit cursus risus at ultrices mi
                            tempus imperdiet. Libero enim sed  in. Cursus mattis molestie a iaculis at
                            erat. Nibh cras pulvinar mattis nunc sed blandit libero. elit ullamcorper
                            dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.
                        </p>

                        <a className='text-black font-medium text-sm underline underline-offset-8 flex justify-start pb-6 py-5'>
                            Read More
                        </a>
                    </div>

                </div>

                {/* RIGHT SIDEBAR */}
                <div className="w-full lg:w-[30%]">
                    <div className="flex flex-col gap-10">

                        {/* Search */}
                        <div className="flex items-center border px-4 py-2 rounded-md shadow-sm w-full">
                            <input
                                type="text"
                                className="w-full outline-none text-[14px] text-[#9F9F9F]"
                            />
                            <img src={search} />
                        </div>

                        {/* Categories */}
                        <div>
                            <h2 className="text-[20px] font-medium pb-4">Categories</h2>
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between text-[#9F9F9F] text-[16px]">
                                    <p>Crafts</p><span>2</span>
                                </div>
                                <div className="flex justify-between text-[#9F9F9F] text-[16px]">
                                    <p>Design</p><span>8</span>
                                </div>
                                <div className="flex justify-between text-[#9F9F9F] text-[16px]">
                                    <p>Handmade</p><span>7</span>
                                </div>
                                <div className="flex justify-between text-[#9F9F9F] text-[16px]">
                                    <p>Interior</p><span>1</span>
                                </div>
                                <div className="flex justify-between text-[#9F9F9F] text-[16px]">
                                    <p>Wood</p><span>6</span>
                                </div>
                            </div>
                        </div>

                        {/* Recent Posts */}
                        <div>
                            <h2 className="text-[20px] font-medium pb-4">Recent Posts</h2>

                            <div className="flex gap-4 items-center pb-4">
                                <img src={img1} className="w-[80px] h-[80px] object-cover rounded-md" />
                                <div>
                                    <p className="text-[14px] text-black">Going all-in with millennial design</p>
                                    <p className="text-[12px] text-[#9F9F9F]">03 Aug 2022</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center pb-4">
                                <img src={img2} className="w-[80px] h-[80px] object-cover rounded-md" />
                                <div>
                                    <p className="text-[14px] text-black">Exploring new ways of decorating</p>
                                    <p className="text-[12px] text-[#9F9F9F]">03 Aug 2022</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center pb-4">
                                <img src={img3} className="w-[80px] h-[80px] object-cover rounded-md" />
                                <div>
                                    <p className="text-[14px] text-black">Handmade pieces that took time</p>
                                    <p className="text-[12px] text-[#9F9F9F]">03 Aug 2022</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            <ReturnPolicy />
            <Footer />
        </>
    )
}

export default Blog
