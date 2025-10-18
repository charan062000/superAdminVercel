import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import RevenueCard from "./revenucard/RevenueCard";
import Moucards from "./moucard/Moucards";

const TotalRevenue = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef(null);

  const handleIconClick = () => {
    datePickerRef.current.setFocus(); // open calendar on icon click
  };

  return (
    <div className="flex flex-col items-center w-fill[1105px] h-auto[383px] rounded-[20px] border p-[30px] gap-[35px] bg-[#f8fafc] border-[#eeeeee]">
      <div className="flex w-[1045px] h-[114px] justify-between">
        <div className="flex flex-col">
          <p className="w-[173px] h-[32px] font-poppins font-medium text-[20px] leading-[32px] text-[#05004e]">
            Total revenue
          </p>
          <p className="font-manrope font-extrabold text-[50px] text-[#05004E] leading-[100%] text-nowrap">
            ₹ 13,12,980
          </p>
        </div>
        <div className="flex gap-[25px] justify-items-center border-l pl-[20px]">
          <span className="flex flex-col items-baseline">
            <p className=" font-poppins font-normal text-[20px] text-[#737791] text-start">
              This month
            </p>
            <p className=" font-manrope font-extrabold text-[30px] text-[#05004E] leading-[100%] text-nowrap">
              ₹ 1,12,980
            </p>
          </span>
          <span>
            <p className=" font-poppins font-600 text-[20px] leading-[32px] text-[#737791] text-start text-nowrap">
              Today's revenue
            </p>
            <p className=" font-manrope font-extrabold text-[30px] text-[#05004E] leading-[100%] text-nowrap">
              ₹ 52,980
            </p>
          </span>
        </div>

        <div className="flex w-[292px] h-[63px] gap-[10px] items-end">
          <div className="flex flex-col w-[200px] h-[62px] gap-[5px] ">
            <span className="w-[86px] h-[14px] font-inter font-semibold text-[12px] text-[#3a3a3a] ">
              Custom Month
            </span>
            <div className="relative flex items-center w-[200px] h-[44px] rounded-[10px] border p-[15px] bg-[#ffffff] border-[#dcdcdc]">
              <DatePicker
                ref={datePickerRef}
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                dateFormat="MMMM yyyy"
                showMonthYearPicker
                className="w-full bg-transparent outline-none font-inter font-medium text-[14px] text-[#555555] pr-[30px]"
              />

              <img
                src="/calander.png"
                alt="calendar"
                className="w-[24px] h-[24px] absolute right-[15px] cursor-pointer"
                onClick={handleIconClick}
              />
            </div>
          </div>
          <div className="w-[115px] h-[44px] rounded-[10px] p-[15px] bg-[#0070ff] flex items-center justify-center">
            <button className="w-[85px] h-[14px] font-inter font-bold text-[14px] text-[#ffffff]">
              View Report
            </button>
          </div>
        </div>
      </div>

      {/* revenue cards */}
      <div className="flex flex-col gap-[20px]">
        <RevenueCard />
        <Moucards />
      </div>
    </div>
  );
};

export default TotalRevenue;
