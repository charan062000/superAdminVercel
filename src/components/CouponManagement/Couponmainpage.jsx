import React, { useState } from "react";
import Dashboard from "./CouponDashboard";
import AddNew from "./AddnewForm";
import Coupons from "./Coupons";

const Couponmainpage = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="w-full flex flex-col items-start">
      {/* Tabs */}
      <div className="flex w-[525px] h-[33px] border-b-[2px] border-[#dcdcdc]">
        <button
          className={`w-[183px] h-[33px] px-[35px] pb-[12px] text-nowrap font-inter font-semibold text-[17px] leading-[100%] hover:cursor-pointer ${
            activeTab === "Dashboard"
              ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("Dashboard")}
        >
          📊Dashboard
        </button>

        <button
          className={`w-[183px] h-[33px] px-[35px] pb-[12px] font-inter font-semibold text-[17px] leading-[100%] hover:cursor-pointer${
            activeTab === "AddNew"
              ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("AddNew")}
        >
          Add New ➕
        </button>

        <button
          className={`w-[183px] h-[33px] px-[35px] pb-[12px] font-inter font-semibold text-[17px] leading-[100%] hover:cursor-pointer${
            activeTab === "Coupons"
              ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("Coupons")}
        >
          🎟️ Coupons
        </button>
      </div>

      {/* Tab Content */}
      <div className="w-full mt-4 flex justify-center">
        {activeTab === "Dashboard" && <Dashboard />}
        {activeTab === "AddNew" && <AddNew />}
        {activeTab === "Coupons" && <Coupons />}
      </div>
    </div>
  );
};

export default Couponmainpage;
