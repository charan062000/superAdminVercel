import React from "react";

const NoDataView = ({ type, title, message, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[220px] rounded-[12px] border border-[#EAECF0] bg-white p-8 text-center">
      <div className="w-[64px] h-[64px] rounded-full bg-[#EEF2FF] flex items-center justify-center mb-3">
        <span className="text-[#5D5FEF] font-inter text-[18px] font-bold">
          {type?.[0] || "!"}
        </span>
      </div>
      <h3 className="font-inter text-[18px] font-semibold text-[#101828] mb-1">
        {title || "No Data"}
      </h3>
      <p className="font-inter text-[14px] text-[#667085] mb-4">
        {message || "Nothing to display right now."}
      </p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 h-[36px] rounded-md bg-[#5D5FEF] text-white text-[14px]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default NoDataView;
