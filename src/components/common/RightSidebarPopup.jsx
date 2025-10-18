import React from "react";
import { useDispatch, useSelector } from "react-redux";

// Icons
import IncIcon from "@/assets/icons/price/IncIcon";
import DecIcon from "@/assets/icons/price/DecIcon";

import {
  updatePackagePrice,
  updateServiceQuantity,
  savePricingState,
  resetPricing,
} from "@/features/defaultPricing/defaultPricingSlice";
const RightSidebarPopup = ({ onSave }) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state.defaultPricing.services);
  const packagePrice = useSelector(
    (state) => state.defaultPricing.packagePrice
  );

  const handleIncrement = (serviceName) => {
    const newQuantity = serviceData[serviceName].quantity + 1;
    dispatch(updateServiceQuantity({ serviceName, quantity: newQuantity }));
    dispatch(
      updatePackagePrice(packagePrice + serviceData[serviceName].pricePerUnit)
    );
  };

  const handleDecrement = (serviceName) => {
    if (
      serviceData[serviceName].quantity > serviceData[serviceName].minQuantity
    ) {
      const newQuantity = serviceData[serviceName].quantity - 1;
      dispatch(updateServiceQuantity({ serviceName, quantity: newQuantity }));
      dispatch(
        updatePackagePrice(packagePrice - serviceData[serviceName].pricePerUnit)
      );
    }
  };

  const handleInputChange = (e, serviceName) => {
    let input = parseInt(e.target.value);
    if (Number.isNaN(input)) return;

    if (input < serviceData[serviceName].minQuantity)
      input = serviceData[serviceName].minQuantity;

    const diff = input - serviceData[serviceName].quantity;
    dispatch(updateServiceQuantity({ serviceName, quantity: input }));
    dispatch(
      updatePackagePrice(
        packagePrice + diff * serviceData[serviceName].pricePerUnit
      )
    );
  };

 const handleSave = () => {
   dispatch(savePricingState()); // Dispatch the save action to Redux
   onSave(); // Call the function from the parent to show toast and close popup
 };

  const totalServices =
    serviceData.AIResume.quantity +
    serviceData.AICoverLetter.quantity +
    serviceData.AIResumeOptimization.quantity +
    serviceData.AISpecifiedJobResume.quantity +
    serviceData.LinkedInOptimization.quantity +
    serviceData.CareerGuide.quantity;
  if (!serviceData) {
    return <div className="p-4 text-center text-gray-500">Loading...</div>;
  }

  const handlesPack = (packPrice) => {
    if (packPrice == "119") {
      dispatch(resetPricing());
      dispatch(updatePackagePrice(119));
      dispatch(
        updateServiceQuantity({ serviceName: "CareerGuide", quantity: 0 })
      );
    } else {
      dispatch(resetPricing());
      dispatch(updatePackagePrice(199));
      dispatch(
        updateServiceQuantity({ serviceName: "CareerGuide", quantity: 1 })
      );
    }
  };
  return (
    <div className="w-full flex flex-col gap-[5px] bg-white h-full p-[30px] overflow-y-auto justify-between">
      <div>
        <h1 className=" font-lexend font-semibold text-[#222222] text-[35px]">
          Update Pack and Services
        </h1>
        {/* packs */}
        <div className="flex gap-5 font-extrabold font-manrope items-center text-[20px] mt-4  dark:text-white">
          Packs:
          <div
            className={`px-5 py-1 border-2 rounded-[12px] cursor-pointer flex gap-2 ${
              serviceData.CareerGuide.quantity === 0 && packagePrice >= 119
                ? "bg-blue-50 border-blue-600 dark:bg-blue-950 dark:border-blue-600"
                : "border-gray-300 dark:bg-gray-900 dark:border-gray-800"
            }  dark:text-white `}
            onClick={() => handlesPack("119")}
          >
            <img
              src={`/Svg/${
                serviceData.CareerGuide.quantity === 0 && packagePrice >= 119
                  ? "check"
                  : "uncheck"
              }.svg`}
              alt="check or uncheck"
              width="24px"
            />
            ₹ 119
          </div>
          <div
            className={`px-5 py-1 border-2 rounded-[12px] cursor-pointer flex gap-2 ${
              serviceData.CareerGuide.quantity !== 0 && packagePrice >= 199
                ? "bg-blue-50 border-blue-600 dark:bg-blue-950 dark:border-blue-600"
                : "border-gray-300 dark:bg-gray-900 dark:border-gray-800"
            }  dark:text-white `}
            onClick={() => handlesPack("199")}
          >
            <img
              src={`/Svg/${
                serviceData.CareerGuide.quantity !== 0 && packagePrice >= 199
                  ? "check"
                  : "uncheck"
              }.svg`}
              alt="check or uncheck"
              width="24px"
            />
            ₹ 199
          </div>
        </div>
        <div className="mt-8 flex gap-[20px] items-center justify-center flex-wrap w-full h-fit">
          {/* 1 AI Resume */}
          <div className="flex w-[200px] flex-col gap-[10px] group">
            {/* card*/}
            <div className="relative w-[200px] h-36 bg-gray-100 rounded-t-[24px] rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-[#000000] text-xl leading-5">
                  <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                    AI
                  </span>
                  <br />
                  Resume
                </p>
              </div>
              <img
                loading="lazy"
                src="/Svg/Airesume.svg"
                alt="AI Resume"
                className="w-[100px] h-[141px] absolute right-[-15px] bottom-[-20px] transition-all duration-300 group-hover:right-[-35px] group-hover:bottom-0"
              />
            </div>

            <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
              <div
                onClick={() => handleDecrement("AIResume")}
                className="cursor-pointer"
              >
                <DecIcon
                  color={
                    serviceData.AIResume.quantity >
                    serviceData.AIResume.minQuantity
                      ? "#b60000"
                      : "#DCDCDC"
                  }
                />
              </div>
              <input
                type="text"
                value={serviceData.AIResume.quantity}
                onChange={(e) => handleInputChange(e, "AIResume")}
                className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
              />
              <div
                onClick={() => handleIncrement("AIResume")}
                className="cursor-pointer"
              >
                <IncIcon />
              </div>
            </div>
          </div>

          {/* 2 AI Cover Letter */}
          <div className="flex w-[200px] flex-col gap-[10px] group">
            <div className="relative w-[200px] h-36 bg-gray-100 rounded-t-[24px] rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
                  <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                    AI
                  </span>
                  <br />
                  Cover Letter
                </p>
              </div>
              <img
                loading="lazy"
                src="/Svg/AicoverLetter.svg"
                alt="AI Cover Letter"
                className="w-[100px] h-[141px] absolute right-[-10px] bottom-[-10px] transition-all duration-300 group-hover:right-[-40px] group-hover:bottom-0"
              />
            </div>
            <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
              <div
                onClick={() => handleDecrement("AICoverLetter")}
                className="cursor-pointer"
              >
                <DecIcon
                  color={
                    serviceData.AICoverLetter.quantity >
                    serviceData.AICoverLetter.minQuantity
                      ? "#b60000"
                      : "#DCDCDC"
                  }
                />
              </div>
              <input
                type="text"
                value={serviceData.AICoverLetter.quantity}
                onChange={(e) => handleInputChange(e, "AICoverLetter")}
                className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
              />
              <div
                onClick={() => handleIncrement("AICoverLetter")}
                className="cursor-pointer"
              >
                <IncIcon />
              </div>
            </div>
          </div>

          {/* 3 AI Resume Optimization */}
          <div className="flex w-[200px] flex-col gap-[10px] group">
            <div className="relative w-[200px] h-36 bg-gray-100  rounded-t-[24px] rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
                  <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                    AI
                  </span>
                  <br />
                  Resume
                  <br />
                  Optimization
                </p>
              </div>
              <img
                loading="lazy"
                src="/Svg/resumeOptimizer.svg"
                alt="AI Resume Optimization"
                className="w-[110px] h-[141px] absolute right-[-20px] bottom-[-10px] transition-all duration-300 group-hover:right-[-35px] group-hover:bottom-0"
              />
            </div>
            <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
              <div
                onClick={() => handleDecrement("AIResumeOptimization")}
                className="cursor-pointer"
              >
                <DecIcon
                  color={
                    serviceData.AIResumeOptimization.quantity >
                    serviceData.AIResumeOptimization.minQuantity
                      ? "#b60000"
                      : "#DCDCDC"
                  }
                />
              </div>
              <input
                type="text"
                value={serviceData.AIResumeOptimization.quantity}
                onChange={(e) => handleInputChange(e, "AIResumeOptimization")}
                className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
              />
              <div
                onClick={() => handleIncrement("AIResumeOptimization")}
                className="cursor-pointer"
              >
                <IncIcon />
              </div>
            </div>
          </div>

          {/* 4 AI Specified Job Resume */}
          <div className="flex w-[200px] flex-col gap-[10px] group">
            <div className="relative w-[200px] h-36 bg-gray-100  rounded-t-[24px] rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
                  <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                    AI
                  </span>
                  &nbsp;Specified
                  <br />
                  Job Resume
                </p>
              </div>
              <img
                loading="lazy"
                src="/Svg/jobsearch.svg"
                alt="AI Specified Job Resume"
                className="w-[85px] h-[120px] absolute right-[-15px] transition-all duration-300 group-hover:right-0 group-hover:-rotate-12"
              />
            </div>
            <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
              <div
                onClick={() => handleDecrement("AISpecifiedJobResume")}
                className="cursor-pointer"
              >
                <DecIcon
                  color={
                    serviceData.AISpecifiedJobResume.quantity >
                    serviceData.AISpecifiedJobResume.minQuantity
                      ? "#b60000"
                      : "#DCDCDC"
                  }
                />
              </div>
              <input
                type="text"
                value={serviceData.AISpecifiedJobResume.quantity}
                onChange={(e) => handleInputChange(e, "AISpecifiedJobResume")}
                className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
              />
              <div
                onClick={() => handleIncrement("AISpecifiedJobResume")}
                className="cursor-pointer"
              >
                <IncIcon />
              </div>
            </div>
          </div>

          {/* 5 LinkedIn Optimization */}
          <div className="flex w-[200px] flex-col gap-[10px] group">
            {/* card */}
            <div className="relative w-[200px] h-36 bg-gray-100 rounded-t-[24px]  rounded-b-[10px] flex overflow-hidden border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-xl text-[#000000] leading-5">
                  LinkedIn
                  <br />
                  Optimization
                </p>
              </div>
              <img
                loading="lazy"
                src="/Svg/linkedin.svg"
                alt="LinkedIn Optimization"
                className="w-[110px] h-[141px] absolute right-[-15px] top-[-20px] transition-all duration-300 group-hover:right-[-10px]"
              />
            </div>
            <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
              <div
                onClick={() => handleDecrement("LinkedInOptimization")}
                className="cursor-pointer"
              >
                <DecIcon
                  color={
                    serviceData.LinkedInOptimization.quantity >
                    serviceData.LinkedInOptimization.minQuantity
                      ? "#b60000"
                      : "#DCDCDC"
                  }
                />
              </div>
              <input
                type="text"
                value={serviceData.LinkedInOptimization.quantity}
                onChange={(e) => handleInputChange(e, "LinkedInOptimization")}
                className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
              />
              <div
                onClick={() => handleIncrement("LinkedInOptimization")}
                className="cursor-pointer"
              >
                <IncIcon />
              </div>
            </div>
          </div>

          {/* 6 Career Guide   */}
          <div
            className={`flex w-[200px] flex-col gap-[10px] ${
              serviceData.CareerGuide.quantity === 0 &&
              "saturate-0 cursor-not-allowed"
            }`}
          >
            {/* card */}
            <div className="relative w-[200px] h-36 bg-gray-100 rounded-t-[24px] rounded-b-[10px] flex  overflow-hidden group border border-[#DCDCDC]">
              <div className="p-4 flex items-end">
                <p className="font-manrope font-bold text-xl ">Career Guide</p>
              </div>
              <img
                loading="lazy"
                src="/Svg/careerguide.png"
                alt="CareerGuide"
                className={`w-[70px] sm:w-[90px] md:w-[160px] absolute right-[-35px] top-[-40px] transition-all duration-300 ease-in-out group-hover:-right-[10px] group-hover:w-[160px] ${
                  serviceData.CareerGuide.quantity === 0 &&
                  "group-hover:right-[-35px] group-hover:w-[160px]"
                }`}
              />
            </div>
            {serviceData.CareerGuide.quantity === 0 ? (
              <div className="w-[200px] h-[60px] px-[30px] dark:bg-[#161717] dark:border-[#343636] ] bg-gray-100 rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC] text-[16px] font-lexend text-center dark:text-gray-200 ">
                Unavailable in this Pack
              </div>
            ) : (
              <div className="w-[200px] h-[60px] px-[30px] bg-white rounded-b-[24px] rounded-t-[10px] flex items-center justify-between border border-[#DCDCDC]">
                <div
                  onClick={() => handleDecrement("CareerGuide")}
                  className="cursor-pointer"
                >
                  <DecIcon
                    color={
                      serviceData.CareerGuide.quantity >
                      serviceData.CareerGuide.minQuantity
                        ? "#b60000"
                        : "#DCDCDC"
                    }
                  />
                </div>
                <input
                  type="text"
                  value={serviceData.CareerGuide.quantity}
                  onChange={(e) => handleInputChange(e, "CareerGuide")}
                  className="w-[65px] text-center font-inter font-semibold text-[#101010] text-[35px] border-none focus:outline-none focus:ring-0 "
                />
                <div
                  onClick={() => handleIncrement("CareerGuide")}
                  className="cursor-pointer"
                >
                  <IncIcon />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* total */}
      <div className="flex flex-col items-end  gap-[20px] w-full  font-inter text-[20px] font-semibold">
        <div className="flex w-full items-end justify-between  text-[#222222] ">
          <p>Total Service:{totalServices}</p>
          <p>
            Price Per User:&nbsp;
            <span className="text-[30px] text-blue-500 font-extrabold">
              ₹{packagePrice}
            </span>
          </p>
        </div>
        <div
          className="flex w-[171px] h-[44px] rounded-[8px] px-[16px] py-[10px] bg-blue-500 items-center justify-center cursor-pointer"
          onClick={handleSave}
        >
          <span className="font-inter font-semibold text-[20px] text-[#ffffff]">
            Save Changes
          </span>
        </div>
      </div>
    </div>
  );
};

export default RightSidebarPopup;
