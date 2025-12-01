import React from "react";

const Footer: React.FC = () => {
  return (
    <div className="bg-white w-full py-12 px-6">
      
      <div className="flex flex-col md:flex-row flex-wrap justify-between gap-10 md:gap-0 w-full">

        {/* Address */}
        <div className="md:w-1/4 text-center md:text-left md:mt-10">
          <p className="text-[#9F9F9F] font-poppins text-[16px]">
            400 University Drive Suite 200 Coral<br />
            Gables,<br />
            FL 33134 USA
          </p>
        </div>

        {/* Link Section */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h3 className="text-[#9F9F9F] font-[500] text-[16px] font-poppins">
            Link
          </h3>
          <p className="text-black font-poppins">Home</p>
          <p className="text-black font-poppins">Shop</p>
          <p className="text-black font-poppins">About</p>
          <p className="text-black font-poppins">Contact</p>
        </div>

        {/* Help Section */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h3 className="text-[#9F9F9F] font-[500] text-[16px] font-poppins">
            Help
          </h3>
          <p className="text-black font-poppins">Payment Options</p>
          <p className="text-black font-poppins">Returns</p>
          <p className="text-black font-poppins">Privacy Policies</p>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-3 text-center md:text-left">
          <h3 className="text-[#9F9F9F] font-[500] text-[16px] font-poppins">
            Newsletter
          </h3>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <input
              type="text"
              value="Enter your Email Address"
              className="border-b-2 border-black py-2 px-3 w-full"
            />
            <button className="border-b-2 border-black py-2 font-poppins">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-[#9F9F9F] my-10"></div>
      <p className="text-black font-poppins text-center md:text-left">
        2022 Meubel House. All rights reverved
      </p>
    </div>
  );
};

export default Footer;
