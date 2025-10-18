import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setCsvFilters,
  closeCsvFilterPopup,
} from "../../features/csv/csvSlice";

const FilterCsvInner = () => {
  const dispatch = useDispatch();
  const { filters = {}, tab } = useSelector((state) => state.csv);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setCsvFilters({ [name]: value }));
  };

  const applyFilter = () => {
    dispatch(closeCsvFilterPopup());
  };

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="relative flex flex-col w-[735px] bg-white rounded-[20px] border border-[#EEEEEE] shadow-lg px-[30px] py-[24px] gap-[20px]">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-[10px]">
            <div className="w-[24px] h-[24px] rounded-full bg-[#5D5FEF]" />
            <h2 className="font-plusjakarta font-bold text-[25px] text-[#1A1C1E]">
              Filter List
            </h2>
          </div>
          <button onClick={() => dispatch(closeCsvFilterPopup())}>
            <span className="inline-block w-6 h-6 rounded-full bg-[#E5E7EB] text-[#111827] leading-6 text-center hover:cursor-pointer">
              ×
            </span>
          </button>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-[15px]">
          <div className="flex gap-[15px]">
            <div className="flex flex-col gap-[8px] w-[330px]">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Contact Name
              </label>
              <input
                className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder="Enter Contact Person Name"
                name="contactName"
                value={filters.contactName || ""}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col gap-[8px] w-[330px]">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Total Pricing
              </label>
              <input
                className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder="Enter Total Price"
                name="totalPrice"
                value={filters.totalPrice || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex gap-[15px]">
            <div className="flex flex-col gap-[8px] w-[330px]">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                No. of Users
              </label>
              <input
                className="w-full h-[44px] font-inter rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
                placeholder="e.g. 500, 1000"
                name="users"
                value={filters.users || ""}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col gap-[8px] w-[330px]">
              <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
                Payment Status
              </label>
              <select
                className="w-full h-[44px] rounded-[10px] border border-[#DCDCDC] bg-white px-[10px] text-[14px] text-[#3A3A3A] outline-none"
                name="paymentStatus"
                value={filters.paymentStatus || ""}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select Payment Status
                </option>
                {tab === "All CSV" && (
                  <>
                    <option value="Pending">Pending</option>
                    <option value="Received">Received</option>
                  </>
                )}
                {tab === "Hold CSV" && <option value="Pending">Pending</option>}
                {tab === "Rejected CSV" && (
                  <option value="Received">Received</option>
                )}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-[8px] w-[330px]">
            <label className="font-inter font-semibold text-[12px] text-[#3A3A3A]">
              College Code
            </label>
            <input
              className="w-full h-[44px] rounded-[10px] border border-[#DCDCDC] px-[15px] text-[14px]"
              placeholder="Enter Code"
              name="collegeCode"
              value={filters.collegeCode || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-[15px] mt-[20px]">
          <button
            className="w-[140px] h-[44px] rounded-[8px] bg-[#999999] font-inter text-white font-bold text-[20px] hover:cursor-pointer"
            onClick={() =>
              dispatch(
                setCsvFilters({
                  contactName: "",
                  totalPrice: "",
                  users: "",
                  paymentStatus: "",
                  collegeCode: "",
                })
              )
            }
          >
            Clear Filter
          </button>
          <button
            className="w-[140px] h-[44px] rounded-[8px] font-inter bg-[#0070FF] text-white font-bold text-[20px] hover:cursor-pointer"
            onClick={applyFilter}
          >
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterCsvInner;
