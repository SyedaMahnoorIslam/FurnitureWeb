
// import React, { useState } from 'react'
// import heart from '../assets/icons/akar-icons_heart.svg'
// import search from '../assets/icons/akar-icons_search.svg'
// import user from '../assets/icons/mdi_account-alert-outline.svg'
// import cart from '../assets/icons/Vector.svg'

// const Navbar: React.FC = () => {
//     const [open, setOpen] = useState(false)

//     return (
//         <>
//         {/* Sahi wali Navbar */}
//             <div className="hidden lg:flex h-8 bg-transparent space-x-32 pt-6 justify-end content-center pr-20 pb-12">
//                 <ol className='flex space-x-16 text-black font-medium font-poppins'>
//                     <li><a>Home</a></li>
//                     <li><a>Shop</a></li>
//                     <li><a>About</a></li>
//                     <li><a>Contact</a></li>
//                 </ol>
//                 <ol className='flex space-x-16'>
//                     <li className='w-6'><img src={user} /></li>
//                     <li className='w-5'><img src={heart} /></li>
//                     <li className='w-5'><img src={search} /></li>
//                     <li className='w-5'><img src={cart} /></li>
//                 </ol>
//             </div>

//             {/* MOBILE navbar*/}
//             <div className="lg:hidden px-4 py-4 flex justify-between items-center">
                
//                 {/* Hamburger */}
//                 <button onClick={() => setOpen(!open)} className="flex flex-col space-y-[5px]">
//                     <span className="w-6 h-[3px] bg-black"></span>
//                     <span className="w-6 h-[3px] bg-black"></span>
//                     <span className="w-6 h-[3px] bg-black"></span>
//                 </button>

//                 <ol className='flex space-x-6'>
//                     <li className='w-6'><img src={user} /></li>
//                     <li className='w-5'><img src={heart} /></li>
//                     <li className='w-5'><img src={search} /></li>
//                     <li className='w-5'><img src={cart} /></li>
//                 </ol>
//             </div>

//             {open && (
//                 <div className="lg:hidden bg-white shadow-lg rounded-xl mt-2 mx-4 p-4 w-[40%] absolute z-[9998]">
//                     <ol className='flex flex-col space-y-4 text-black font-medium font-poppins'>
//                         <li><a>Home</a></li>
//                         <li><a>Shop</a></li>
//                         <li><a>About</a></li>
//                         <li><a>Contact</a></li>
//                     </ol>
//                 </div>
//             )}
//         </>
//     )
// }

// export default Navbar
import React, { useState } from 'react'
import { Link } from "react-router-dom";   // ⭐ ADD THIS
import heart from '../assets/icons/akar-icons_heart.svg'
import search from '../assets/icons/akar-icons_search.svg'
import user from '../assets/icons/mdi_account-alert-outline.svg'
import cart from '../assets/icons/Vector.svg'

const Navbar: React.FC = () => {
    const [open, setOpen] = useState(false)

    return (
        <>
            {/* Desktop Navbar */}
            <div className="hidden lg:flex h-8 bg-transparent space-x-32 pt-6 justify-end content-center pr-20 pb-12">
                <ol className='flex space-x-16 text-black font-medium font-poppins'>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ol>

                <ol className='flex space-x-16'>
                    <li className='w-6'><Link to="/myAccount"><img src={user} /></Link></li>
                    <li className='w-5'><img src={heart} /></li>
                    <li className='w-5'><img src={search} /></li>
                    <li className='w-5'><Link to="/cart"><img src={cart} /></Link></li>
                </ol>
            </div>

            {/* Mobile Navbar */}
            <div className="lg:hidden px-4 py-4 flex justify-between items-center">

                {/* Hamburger */}
                <button onClick={() => setOpen(!open)} className="flex flex-col space-y-[5px]">
                    <span className="w-6 h-[3px] bg-black"></span>
                    <span className="w-6 h-[3px] bg-black"></span>
                    <span className="w-6 h-[3px] bg-black"></span>
                </button>

                <ol className='flex space-x-6'>
                    <li className='w-6'><Link to="/myAccount"><img src={user} /></Link></li>
                    <li className='w-5'><img src={heart} /></li>
                    <li className='w-5'><img src={search} /></li>
                    <li className='w-5'><Link to="/cart"><img src={cart} /></Link></li>
                </ol>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="lg:hidden bg-white shadow-lg rounded-xl mt-2 mx-4 p-4 w-[40%] absolute z-[9998]">
                    <ol className='flex flex-col space-y-4 text-black font-medium font-poppins'>
                        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
                        <li><Link to="/shop" onClick={() => setOpen(false)}>Shop</Link></li>
                        <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
                        <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
                    </ol>
                </div>
            )}
        </>
    )
}

export default Navbar;
