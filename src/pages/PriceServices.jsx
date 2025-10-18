import React from "react";
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";
import PriceCard from "../components/PriceService/PriceForOrgaization/PriceCard";
import NormalUser from "../components/PriceService/NormalPrice/NormalUser";
const PriceServices = () => {
  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
        <TopNav>Price Control</TopNav>
        <hr className="w-[1105px] h-0 border border-[#eeeeee]"></hr>
        <div className="Default price flex flex-col w-[1105px] h-[192px] gap-[10px]">
          <p className="w-[261px] h-[21px] font-[inter] font-semibold text-[17px] leading-[100%] tracking-[0%] text-[#555555]">
            Default Price For Organizations:
          </p>
          <div className="servicescards w-[1105px] h-[161px] gap-[40px]">
            <PriceCard />
          </div>
        </div>
        <hr className="w-[1105px] h-0 border border-[#eeeeee]"></hr>
        <div className="NormalUSer Price">
          <p className="w-[261px] h-[21px] font-[inter] font-semibold text-[17px] leading-[100%] tracking-[0%] text-[#555555]">
            Normal User Price Per Services:
          </p>
          <NormalUser/>
        </div>
      </div>
    </WhiteBoard>
  );
};

export default PriceServices;
