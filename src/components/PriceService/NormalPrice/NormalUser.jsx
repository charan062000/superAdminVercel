import React from "react";
import { useDispatch, useSelector } from "react-redux";

import IncIcon from "@/assets/icons/price/IncIcon";
import DecIcon from "@/assets/icons/price/DecIcon";

import {
  updateServicePrice,
  updatePackagePrice,
} from "../../../features/defaultPricing/defaultPricingSlice";

const ServiceCard = ({ serviceName, title, imgSrc, extraClasses = "" }) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state.defaultPricing.services);
  const packagePrice = useSelector(
    (state) => state.defaultPricing.packagePrice
  );

  const currentService = serviceData[serviceName];

  const handleIncrement = () => {
    const newPrice = currentService.pricePerUnit + 1;
    dispatch(updateServicePrice({ serviceName, price: newPrice }));
    dispatch(updatePackagePrice(packagePrice + 1));
  };

  const handleDecrement = () => {
    if (currentService.pricePerUnit > currentService.minPrice) {
      const newPrice = currentService.pricePerUnit - 1;
      dispatch(updateServicePrice({ serviceName, price: newPrice }));
      dispatch(updatePackagePrice(packagePrice - 1));
    }
  };

  const handleInputChange = (e) => {
    let input = parseInt(e.target.value, 10);
    if (Number.isNaN(input)) return;
    if (input < currentService.minPrice) input = currentService.minPrice;

    const diff = input - currentService.pricePerUnit;
    dispatch(updateServicePrice({ serviceName, price: input }));
    dispatch(updatePackagePrice(packagePrice + diff));
  };

  return (
    <div className="flex w-[200px] flex-col gap-[10px] group">
      {/* Card Top Section */}
      <div
        className={`relative w-[200px] h-36 bg-[#f8f8f8] rounded-t-[24px] rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC] ${extraClasses}`}
      >
        <div className="p-4 flex items-end">
          {typeof title === "string" ? (
            <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
              {title}
            </p>
          ) : (
            title
          )}
        </div>
        <img
          loading="lazy"
          src={imgSrc}
          alt={serviceName}
          className="absolute transition-all duration-300 group-hover:transform-none"
        />
      </div>

      {/* Price Input Section */}
      <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
        <div onClick={handleDecrement} className="cursor-pointer">
          <DecIcon
            color={
              currentService.pricePerUnit > currentService.minPrice
                ? "#b60000"
                : "#DCDCDC"
            }
          />
        </div>
        <input
          type="text"
          value={currentService.pricePerUnit}
          onChange={handleInputChange}
          className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
        />
        <div onClick={handleIncrement} className="cursor-pointer">
          <IncIcon />
        </div>
      </div>
    </div>
  );
};

const NormalUser = () => {
  return (
    <div className="w-[896px] h-[448px] flex gap-[20px] flex-wrap mt-2">
      {/* 1 AI Resume */}
      <ServiceCard
        serviceName="AIResume"
        title={
          <p className="font-manrope font-bold text-[#000000] text-xl leading-5">
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              AI
            </span>
            <br />
            Resume
          </p>
        }
        imgSrc="/Svg/Airesume.svg"
        extraClasses=" [&>img]:w-[100px] [&>img]:h-[141px] [&>img]:right-[-15px] [&>img]:bottom-[-20px] group-hover:[&>img]:right-[-35px] group-hover:[&>img]:bottom-0"
      />

      {/* 2 AI Cover Letter */}
      <ServiceCard
        serviceName="AICoverLetter"
        title={
          <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              AI
            </span>
            <br />
            Cover Letter
          </p>
        }
        imgSrc="/Svg/AicoverLetter.svg"
        extraClasses="[&>img]:w-[100px] [&>img]:h-[141px] [&>img]:right-[-10px] [&>img]:bottom-[-10px] group-hover:[&>img]:right-[-40px] group-hover:[&>img]:bottom-0"
      />

      {/* 3 AI Resume Optimization */}
      <ServiceCard
        serviceName="AIResumeOptimization"
        title={
          <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              AI
            </span>
            <br />
            Resume
            <br />
            Optimization
          </p>
        }
        imgSrc="/Svg/resumeOptimizer.svg"
        extraClasses="[&>img]:w-[110px] [&>img]:h-[141px] [&>img]:right-[-10px] [&>img]:bottom-[-10px] group-hover:[&>img]:right-[-20px] group-hover:[&>img]:bottom-0"
      />

      {/* 4 AI Specified Job Resume */}
      <ServiceCard
        serviceName="AISpecifiedJobResume"
        title={
          <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              AI
            </span>
            &nbsp;Specified
            <br />
            Job Resume
          </p>
        }
        imgSrc="/Svg/jobsearch.svg"
        extraClasses="[&>img]:w-[85px] [&>img]:h-[120px] [&>img]:right-[-15px] group-hover:[&>img]:right-0 group-hover:[&>img]:-rotate-12"
      />

      {/* 5 LinkedIn Optimization */}
      <ServiceCard
        serviceName="LinkedInOptimization"
        title={
          <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
            LinkedIn
            <br />
            Optimization
          </p>
        }
        imgSrc="/Svg/linkedin.svg"
        extraClasses="[&>img]:w-[110px] [&>img]:h-[141px] [&>img]:right-[-15px] [&>img]:top-[-20px] group-hover:[&>img]:right-[-5px]"
      />

      {/* 6 Career Guide */}
      <ServiceCard
        serviceName="CareerGuide"
        title={
          <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
            Career Guide
          </p>
        }
        imgSrc="/Svg/careerguide.png"
        extraClasses="[&>img]:w-[160px] [&>img]:right-[-35px] [&>img]:top-[-40px] group-hover:[&>img]:-right-[10px]"
      />
    </div>
  );
};

export default NormalUser;
