import React from 'react'
import Navbar from '../components/navbar'
import bg from '../assets/images/Rectangle1.png'
import logo from '../assets/icons/Meubel House_Logos-05.svg'
import arrow from '../assets/icons/Vector (2).svg'
import ReturnPolicy from '../components/return-policy'
import Footer from '../components/footer'

const MyAccount: React.FC = () => {
    return (
        <>
            <Navbar />

            {/* 1st Section */}
            <div
                className='bg-cover bg-center w-full flex flex-col justify-center items-center py-12'
                style={{ backgroundImage: `url(${bg})` }}>
                <img src={logo} />
                <h1 className='text-black font-[500] text-[48px] max-sm:text-[30px] font-poppins text-center pb-3'>
                    My Account
                </h1>
                <div className='flex flex-row gap-2 justify-center items-center'>
                    <p className='text-black font-[500] text-[16px] font-poppins text-center pb-3'>Home</p>
                    <img className='pb-3' src={arrow} />
                    <p className='text-black font-[300] text-[16px] font-poppins text-center pb-3'>My Account</p>
                </div>
            </div>

            {/* 2nd Section */}
            <div className='flex max-lg:flex-col max-lg:items-center justify-evenly gap-10 p-20 max-md:p-10'>

                {/* Login */}
                <div className='flex flex-col gap-4 w-[300px] max-sm:w-full'>
                    <h1 className='text-black font-[600] text-[36px] font-poppins pb-3 max-sm:text-[28px]'>Login</h1>

                    <label className='text-black font-[500] text-[16px] font-poppins'>Username or email address</label>
                    <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

                    <label className='text-black font-[500] text-[16px] font-poppins'>Password</label>
                    <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

                    <div className='flex flex-row gap-2 items-center'>
                        <input type='checkbox' />
                        <p className='text-black font-[400] text-[16px] font-poppins'>Remember me</p>
                    </div>

                    <div className='flex flex-row gap-3 items-center'>
                        <button className='px-8 py-2 border border-black rounded-lg text-black font-[400] text-[20px] font-poppins max-sm:text-[16px]'>Login</button>
                        <p className='text-[#9F9F9F] font-[300] text-[16px] font-poppins whitespace-nowrap'>Lost your Password?</p>
                    </div>
                </div>

                {/* Register */}
                <div className='flex flex-col gap-4 w-[300px] max-sm:w-full'>
                    <h1 className='text-black font-[600] text-[36px] font-poppins pb-3 max-sm:text-[28px]'>Register</h1>

                    <label className='text-black font-[500] text-[16px] font-poppins'>Email address</label>
                    <input className='h-12 w-full text-start px-2 text-[#9F9F9F] border border-black rounded-md' />

                    <p className='text-[#9F9F9F] font-[300] text-[16px] font-poppins'>A link to set a new password will be sent<br />to your email address.</p>

                    <p className='text-[#9F9F9F] font-[300] text-[16px] font-poppins'>Your personal data will be used to support<br />your experience throughout this website,<br />to manage access to your account, and for<br />other purposes described in our <b>privacy policy.</b></p>

                    <button className='px-8 py-2 border border-black rounded-lg text-black font-[400] text-[20px] font-poppins max-sm:text-[16px]'>Register</button>
                </div>
            </div>

            {/* Footer Section */}
            <ReturnPolicy />
            <Footer />
        </>
    )
}

export default MyAccount
