import React from "react";

const RevenueTable = ({ data, entityType }) => {
  return (
    <div className="overflow-x-auto h-[auto] rounded-lg border border-gray-200 shadow-md">
      <table className="w-[1105px] text-left text-sm font-inter text-gray-700">
        <thead className="bg-[#FCFCFD] font-inter font-medium h-[44px] border-b-[#EAECF0] border-b text-[#667085]">
          <tr className="whitespace-nowrap">
            <th className="w-[381px] h-[44px] px-[24px] py-[12px]">
              Name ({entityType})
            </th>
            <th className="w-[181px] px-[24px] py-[12px]">Code</th>
            <th className=" w-[181px] px-[24px] py-[12px]">Type</th>
            <th className="w-[181px] px-[24px] py-[12px]">
              {entityType === "college" ? "Total Students" : "Total Employees"}
            </th>
            <th className="w-[181px] px-[24px] py-[12px]">Total Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="border-b-[#EAECF0] border-b bg-white hover:bg-gray-50 transition-all font-inter"
            >
              <td className=" h-[44px] px-[24px] py-[12px] whitespace-nowrap font-medium text-[14px] leading-[20px] tracking-[0%] text-[#101828] ">
                {row.name}
              </td>
              <td className=" h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {row.code}
              </td>
              <td className=" h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {row.type}
              </td>
              <td className=" h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {entityType === "college"
                  ? row.totalStudents
                  : row.totalEmployees}
              </td>
              <td className="w-auto h-[44px] px-[24px] py-[12px]">
                {row.totalAmount.toLocaleString("en-IN")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RevenueTable;
