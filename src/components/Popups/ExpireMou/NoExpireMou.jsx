import React from "react";

const NoExpireMou = ({ type }) => {
  return (
    <div className="flex flex-col w-[483px] h-[524.65px] py-[50px] gap-[20px] mx-auto justify-center items-center">
      <div className="w-[367.53px] h-[290.65px]">
        <img src="/TableIcons/nomou.png" />
      </div>
      <div className="flex flex-col w-[483px] h-[33px] gap-[10px] items-center">
        <p className="font-medium text-[26px] font-lexend text-center text-[#6e7fdd]">
          No {type} MOU Available
        </p>
      </div>
    </div>
  );
};

export default NoExpireMou;
