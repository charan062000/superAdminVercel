import React from "react";
import { FaChartLine } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";

const Coupons = () => {
  const couponData = [
    {
      name: "Sarah Johnson",
      type: "Instagram Influencer",
      code: "SARA2401",
      uses: 12,
      plan119: 7,
      plan199: 5,
      validFrom: "Jan 1, 2024",
      validUntil: "Dec 31, 2024",
      commission: "₹85",
      status: "active",
    },
    {
      name: "Mike Chen",
      type: "YouTube Influencer",
      code: "MIKE8765",
      uses: 8,
      plan119: 5,
      plan199: 3,
      validFrom: "Feb 15, 2024",
      validUntil: "Aug 15, 2024",
      commission: "₹55",
      status: "active",
    },
    {
      name: "Priya Sharma",
      type: "Executive",
      code: "PRIY3421",
      uses: 15,
      plan119: 9,
      plan199: 6,
      validFrom: "Jan 10, 2024",
      validUntil: "Dec 31, 2024",
      commission: "₹105",
      status: "active",
    },
    {
      name: "Sale Code",
      type: "Sale",
      code: "SALE50",
      uses: 45,
      plan119: 28,
      plan199: 17,
      validFrom: "Mar 1, 2024",
      validUntil: "Mar 31, 2024",
      commission: "N/A",
      status: "active",
    },
  ];

  return (
    <div className="w-full bg-white rounded-2xl shadow-md p-3">
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-[#111827]">
          All Coupon Codes
        </h2>
        <p className="text-[#6B7280] mt-1 text-[15px] font-inter">
          View and manage all active coupon codes and their usage
        </p>
      </div>

      {/* Table Section */}
      <div className="border border-[#E5E7EB] font-inter rounded-2xl overflow-x-scroll">
        <table className="w-full text-left">
          <thead className="bg-[#F9FAFB] text-[#6B7280] text-nowrap text-[15px] font-semibold">
            <tr>
              <th className="py-2 px-6">Name</th>
              <th className="py-3 px-6">Type</th>
              <th className="py-2 px-6">Code</th>
              <th className="py-2 px-6">Uses</th>
              <th className="py-2 px-6">₹119</th>
              <th className="py-2 px-6">₹199</th>
              <th className="py-2 px-6">Valid From</th>
              <th className="py-2 px-6">Valid Until</th>
              <th className="py-2 px-6">Commission</th>
              <th className="py-2 px-6">Status</th>
            </tr>
          </thead>
          <tbody className="text-[#111827] text-[15px]">
            {couponData.map((coupon, index) => (
              <tr
                key={index}
                className="border-t border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
              >
                <td className="py-4 px-6 font-medium text-nowrap ">
                  {coupon.name}
                </td>
                <td className="py-4 px-6">
                  <span className="bg-[#EEF2FF] text-[#4F46E5] text-[13px] px-3 py-1 rounded-full text-nowrap font-medium">
                    {coupon.type}
                  </span>
                </td>
                <td className=" font-semibold text-[12px] text-[#000000] ">
                  <span className="bg-gray-100 px-4 py-1 rounded-3xl">
                    {coupon.code}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span className="bg-white border px-2 rounded-3xl border-gray-200">
                    {coupon.uses}
                  </span>
                </td>
                <td className="py-4 px-6">{coupon.plan119}</td>
                <td className="py-4 px-6">{coupon.plan199}</td>
                <td className="py-4 px-6 text-[#6B7280] text-nowrap flex justify-center items-center">
                  {coupon.validFrom}
                </td>
                <td className="py-4 px-6 text-[#6B7280] text-nowrap">
                  {coupon.validUntil}
                </td>
                <td className="py-4 px-6 flex items-center justify-center gap-2 text-[#16A34A] font-medium">
                  {coupon.commission !== "N/A" && (
                    <FaChartLine className="text-[#16A34A]" />
                  )}
                  {coupon.commission}
                </td>
                <td className="py-4 px-6">
                  <span className="flex items-center justify-center gap-1 bg-[#ECFDF5] text-[#16A34A] text-[13px] px-3 py-[4px] rounded-full font-medium w-fit">
                    <FaCheckCircle size={13} />
                    {coupon.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Coupons;
