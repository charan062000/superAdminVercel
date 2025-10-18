import React, { useState, useEffect } from "react";
import FilterList from "@/assets/icons/table/FilterList";
import CloseIcon from "@/assets/icons/table/CloseIcon";

const Filter = ({
  values = {},
  tabLabel,
  onChange = () => {},
  onClear = () => {},
  onApply = () => {},
  onClose = () => {},
}) => {
  const [localValues, setLocalValues] = useState({
    contactName: "",
    totalPrice: "",
    users: "",
    paymentStatus: "",
    collegeCode: "",
  });

  // Sync with parent values
  useEffect(() => {
    setLocalValues({
      contactName: values.contactName || "",
      totalPrice: values.totalPrice || "",
      users: values.users || "",
      paymentStatus: values.paymentStatus || "",
      collegeCode: values.collegeCode || "",
    });
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalValues((prev) => ({ ...prev, [name]: value }));
    onChange(e); // send to parent too
  };

  const handleApply = () => {
    onApply(localValues);
    onClose();
  };

  const handleClear = () => {
    setLocalValues({
      contactName: "",
      totalPrice: "",
      users: "",
      paymentStatus: "",
      collegeCode: "",
    });
    onClear();
    onClose();
  };

  return (
    <div
      className="flex justify-center items-center w-full h-full"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-[735px] bg-white rounded-[20px] border border-[#EEEEEE] shadow-lg px-[30px] py-[24px] gap-[20px]"
        onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-[10px]">
            <FilterList />
            <h2 className="font-plusjakarta font-bold text-[25px] text-[#1A1C1E]">
              Filter List
            </h2>
          </div>
          <button onClick={onClose}>
            <CloseIcon />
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
                value={localValues.contactName}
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
                value={localValues.totalPrice}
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
                value={localValues.users}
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
                value={localValues.paymentStatus}
                onChange={handleChange}
              >
                <option value="">Select Payment Status</option>
                {tabLabel === "Pending" && (
                  <option value="Pending">Pending</option>
                )}
                {(tabLabel === "Hold" || tabLabel === "Rejected") && (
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
              value={localValues.collegeCode}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-[15px] mt-[20px]">
          <button
            className="w-[140px] h-[44px] rounded-[8px] bg-[#999999] font-inter text-white font-bold text-[20px] hover:cursor-pointer"
            onClick={handleClear}
          >
            Clear Filter
          </button>
          <button
            className="w-[140px] h-[44px] rounded-[8px] font-inter bg-[#0070FF] text-white font-bold text-[20px] hover:cursor-pointer"
            onClick={handleApply}
          >
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filter;
