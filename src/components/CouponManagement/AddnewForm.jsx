import React, { useState } from "react";
import { FiCalendar } from "react-icons/fi";

const AddNewTab = () => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    startDate: "",
    endDate: "",
    couponCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const generateCode = () => {
    const code =
      formData.name && formData.type
        ? (
            formData.name.split(" ")[0] + Math.floor(Math.random() * 100)
          ).toUpperCase()
        : "NEWCODE10";
    setFormData({ ...formData, couponCode: code });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="w-full max-w-2xl flex flex-col justify-center bg-white rounded-2xl shadow-sm p-10 border border-[#f1f1f1]">
      <h1 className="text-[22px] font-semibold text-gray-900 mb-1">
        Add Influencer or Executive
      </h1>
      <p className="text-gray-500 text-[14px] mb-8">
        Generate a new coupon code for an influencer or executive
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label className="block text-[15px] font-medium text-gray-700 mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#5D5FEF] focus:outline-none placeholder-gray-400 text-[15px]"
          />
        </div>

        {/* Type Dropdown */}
        <div>
          <label className="block text-[15px] font-medium text-gray-700 mb-2">
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-[15px] bg-white focus:ring-2 focus:ring-[#5D5FEF] focus:outline-none"
          >
            <option value="">Select type</option>
            <option value="Instagram Influencer">Instagram Influencer</option>
            <option value="YouTube Influencer">YouTube Influencer</option>
            <option value="Executive">Executive</option>
            <option value="Sale">Sale</option>
          </select>
        </div>

        {/* Coupon Code Field with Generate Button */}
        <div>
          <label className="block text-[15px] font-medium text-gray-700 mb-2">
            Coupon Code
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              name="couponCode"
              placeholder="Enter or generate coupon code"
              value={formData.couponCode}
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#5D5FEF] focus:outline-none placeholder-gray-400 text-[15px]"
            />
            <button
              type="button"
              onClick={generateCode}
              className="bg-[#5D5FEF] text-white px-5 rounded-lg hover:bg-[#4a4ced] transition-all font-medium text-[15px] hover:cursor-pointer"
            >
              Generate
            </button>
          </div>
        </div>

        {/* Date Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-[15px] font-medium text-gray-700 mb-2">
              Start Date
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-3 top-3.5 text-gray-500" />
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-10 py-3 focus:ring-2 focus:ring-[#5D5FEF] focus:outline-none text-[15px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[15px] font-medium text-gray-700 mb-2">
              End Date
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-3 top-3.5 text-gray-500" />
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full border  border-gray-300 rounded-lg px-10 py-3 focus:ring-2 focus:ring-[#5D5FEF] focus:outline-none text-[15px]"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#5D5FEF] to-[#6A5EFF] text-white font-semibold py-3.5 rounded-lg mt-5 hover:opacity-90 transition-all text-[16px] hover:cursor-pointer"
        >
          Create Coupon Code
        </button>
      </form>
    </div>
  );
};

export default AddNewTab;
