import React from "react";

const ReturnPolicy: React.FC = () => {
  return (
    <div className="bg-[#FAF4F4] flex flex-col lg:flex-row justify-evenly items-center px-6 py-14 gap-10 lg:gap-0">

      {/* 1 --- */}
      <div className="flex flex-col justify-start items-center md:items-start text-center md:text-left">
        <h1 className="text-black font-medium text-[28px] md:text-[32px] font-poppins pb-3">
          Free Delivery
        </h1>
        <p className="text-[#9F9F9F] font-[400] text-[18px] md:text-[20px] font-poppins leading-7">
          For all orders over $50, consectetur<br /> adipim scing elit.
        </p>
      </div>

      {/* 2 ---  */}
      <div className="flex flex-col justify-start items-center md:items-start text-center md:text-left">
        <h1 className="text-black font-medium text-[28px] md:text-[32px] font-poppins pb-3">
          90 Days Return
        </h1>
        <p className="text-[#9F9F9F] font-[400] text-[18px] md:text-[20px] font-poppins leading-7">
          If goods have problems, consectetur<br /> adipim scing elit.
        </p>
      </div>

      {/* 3 --- */}
      <div className="flex flex-col justify-start items-center md:items-start text-center md:text-left">
        <h1 className="text-black font-medium text-[28px] md:text-[32px] font-poppins pb-3">
          Secure Payment
        </h1>
        <p className="text-[#9F9F9F] font-[400] text-[18px] md:text-[20px] font-poppins leading-7">
          100% secure payment, consectetur<br /> adipim scing elit.
        </p>
      </div>

    </div>
  );
};

export default ReturnPolicy;
