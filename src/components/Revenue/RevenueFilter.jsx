import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRevenueFilterValues,
  clearRevenueFilters,
  closeRevenueFilterPopup,
} from "../../features/Revenue/revenueSlice";

import FilterList from "@/assets/icons/table/FilterList";
import CloseIcon from "@/assets/icons/table/CloseIcon";

const RevenueFilter = () => {
  const dispatch = useDispatch();
  const { filters, entityType } = useSelector((state) => state.revenue);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setRevenueFilterValues({ name, value }));
  };

  const applyFilter = () => {
    dispatch(closeRevenueFilterPopup());
  };

  const clearFilter = () => {
    dispatch(clearRevenueFilters());
  };

  const namePlaceholder =
    entityType === "service"
      ? "Enter Service Name"
      : "Enter College/Corporate Name";

  return (
    <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-white/30 z-50">
      <div className="relative flex flex-col w-[735px] bg-white rounded-[20px] border border-[#EEEEEE] shadow-lg px-[30px] py-[24px] gap-[20px]">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-[10px]">
            <FilterList />
            <h2 className="font-plusjakarta font-bold text-[25px] text-[#1A1C1E]">
              Filter Revenue
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dispatch(closeRevenueFilterPopup())}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-[15px]">
          <div className="flex gap-[15px]">
            <div className="flex flex-col gap-[8px] w-full">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Name
              </label>
              <input
                className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder={namePlaceholder}
                name="name"
                value={filters.name || ""}
                onChange={handleChange}
              />
            </div>
            {/* Conditionally render the "Code" input */}
            {(entityType === "college" || entityType === "corporate") && (
              <div className="flex flex-col gap-[8px] w-full">
                <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                  Code
                </label>
                <input
                  className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                  placeholder="Enter Code"
                  name="code"
                  value={filters.code || ""}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          <div className="flex gap-[15px]">
            <div className="flex flex-col gap-[8px] w-full">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Min Amount
              </label>
              <input
                type="number"
                className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder="Enter Min Amount"
                name="minAmount"
                value={filters.minAmount || ""}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col gap-[8px] w-full">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Max Amount
              </label>
              <input
                type="number"
                className="w-full h-[44px] rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder="Enter Max Amount"
                name="maxAmount"
                value={filters.maxAmount || ""}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-[15px] mt-[20px]">
          <button
            className="w-[140px] h-[44px] rounded-[8px] bg-[#999999] font-inter text-white font-bold text-[20px]"
            onClick={clearFilter}
          >
            Clear Filter
          </button>
          <button
            className="w-[140px] h-[44px] rounded-[8px] font-inter bg-[#0070FF] text-white font-bold text-[20px]"
            onClick={applyFilter}
          >
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default RevenueFilter;
