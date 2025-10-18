import React, { useState, useMemo } from "react";
// import PropTypes from "prop-types";
import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon";

// ✅ SVG Icons
const FaChartLine = () => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 512 512"
    className="text-[#16A34A]"
    height="1em"
    width="1em"
  >
    <path d="M500 384c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H12c-6.6 0-12-5.4-12-12V76c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v308h436zM309.1 213.2l-64-64c-4.7-4.7-12.3-4.7-17 0L151 226.3l-43-43c-4.7-4.7-12.3-4.7-17 0l-48 48c-4.7 4.7-4.7 12.3 0 17l56 56c4.7 4.7 12.3 4.7 17 0l43-43 76.9 76.9c4.7 4.7 12.3 4.7 17 0l72-72c4.7-4.7 4.7-12.3-.1-17z"></path>
  </svg>
);

const FaCheckCircle = () => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 512 512"
    height="13"
    width="13"
  >
    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628 0z"></path>
  </svg>
);

// ✅ Coupons Table Component
const CouponsTable = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="border border-[#E5E7EB] font-inter rounded-2xl overflow-x-auto">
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
          {data.map((coupon, index) => (
            <tr
              key={index}
              className="border-t border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
            >
              <td className="py-4 px-6 font-medium text-nowrap">
                {coupon.name}
              </td>
              <td className="py-4 px-6">
                <span className="bg-[#EEF2FF] text-[#4F46E5] text-[13px] px-3 py-1 rounded-full text-nowrap font-medium">
                  {coupon.type}
                </span>
              </td>
              <td className="font-semibold text-[12px] text-[#000000]">
                <span className="bg-gray-100 px-4 py-1 rounded-3xl">
                  {coupon.code}
                </span>
              </td>
              <td className="py-4 px-6 text-center">
                <span className="bg-white border px-2 rounded-3xl border-gray-200">
                  {coupon.uses}
                </span>
              </td>
              <td className="py-4 px-6 text-center">{coupon.plan119}</td>
              <td className="py-4 px-6 text-center">{coupon.plan199}</td>
              <td className="py-4 px-6 text-[#6B7280] text-nowrap">
                {coupon.validFrom}
              </td>
              <td className="py-4 px-6 text-[#6B7280] text-nowrap">
                {coupon.validUntil}
              </td>
              <td className="py-4 px-6 flex items-center justify-start gap-2 text-[#16A34A] font-medium">
                {coupon.commission !== "N/A" && <FaChartLine />}
                {coupon.commission}
              </td>
              <td className="py-4 px-6">
                <span
                  className={`flex items-center justify-center gap-1 text-[13px] px-3 py-[4px] rounded-full font-medium w-fit ${
                    coupon.status === "active"
                      ? "bg-[#ECFDF5] text-[#16A34A]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {coupon.status === "active" && <FaCheckCircle />}
                  {coupon.status.charAt(0).toUpperCase() +
                    coupon.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// // ✅ PropTypes to remove yellow warnings
// CouponsTable.propTypes = {
//   data: PropTypes.arrayOf(
//     PropTypes.shape({
//       name: PropTypes.string,
//       type: PropTypes.string,
//       code: PropTypes.string,
//       uses: PropTypes.number,
//       plan119: PropTypes.number,
//       plan199: PropTypes.number,
//       validFrom: PropTypes.string,
//       validUntil: PropTypes.string,
//       commission: PropTypes.string,
//       status: PropTypes.string,
//     })
//   ),
// };

// ✅ Parent container
const CouponsTableContainer = () => {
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
      status: "expired",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const filteredData = useMemo(() => {
    return couponData.filter((item) => {
      const s = searchTerm.toLowerCase();
      const matchSearch =
        item.name.toLowerCase().includes(s) ||
        item.code.toLowerCase().includes(s);
      const matchStatus =
        filterStatus === "all" || item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, couponData]);

  const indexOfLastRow = currentPage * rowsPerPage;
  const currentRows = filteredData.slice(
    indexOfLastRow - rowsPerPage,
    indexOfLastRow
  );
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;

  const downloadCSV = (rows) => {
    const header = [
      "Name",
      "Type",
      "Code",
      "Uses",
      "Plan 119",
      "Plan 199",
      "Valid From",
      "Valid Until",
      "Commission",
      "Status",
    ];
    const csv = [
      header.join(","),
      ...rows.map(
        (r) =>
          `"${r.name}","${r.type}","${r.code}",${r.uses},${r.plan119},${r.plan199},"${r.validFrom}","${r.validUntil}","${r.commission}","${r.status}"`
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute("download", "coupons.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-md p-3">
      <div className="flex w-full items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-[#111827]">
            All Coupon Codes
          </h2>
          <p className="text-[#6B7280] mt-1 text-[15px] font-inter">
            View and manage all active coupon codes and their usage
          </p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center border px-3 rounded-md bg-white">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by name or code..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="ml-2 bg-transparent outline-none"
            />
          </div>

          {/* ✅ Fixed Filter */}
          <select
            className="border rounded-md px-3 py-2 text-sm"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>

          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md"
            onClick={() => downloadCSV(filteredData)}
          >
            <ExportIcon /> Export
          </button>
        </div>
      </div>

      {currentRows.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No coupons found.</p>
        </div>
      ) : (
        <CouponsTable data={currentRows} />
      )}

      {filteredData.length > rowsPerPage && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            className="py-2 px-4 border rounded-md disabled:opacity-50"
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="py-2 px-4 border rounded-md disabled:opacity-50"
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CouponsTableContainer;
