import React from "react";
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";
import RevenueTableContainer from "../components/Revenue/RevenueTableContainer";
import ServicesRevenueTableContainer from "../components/Revenue/ServicesRevenueTableContainer";
import CouponsContainer from "../components/Revenue/CouponsTableContainer";
const Revenue = () => {
  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
        <TopNav>Revenue</TopNav>
        <RevenueTableContainer />
        <ServicesRevenueTableContainer />
        <CouponsContainer/>
      </div>
    </WhiteBoard>
  );
};

export default Revenue;
