import React, { useState, useRef, useEffect } from "react";
// Reusable Dropdown for CSV Files
const CsvDropdown = ({ csvs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!csvs || csvs.length === 0) return <span>-</span>;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main button to open dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium p-1 hover:cursor-pointer"
      >
        <span>{`${csvs.length} CSV(s)`}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-4 w-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-10 top-full mt-1 w-max max-w-xs bg-white border border-gray-200 rounded-md shadow-lg">
          <ul className="py-1">
            {csvs.map((csv, index) => (
              <li
                key={index}
                className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <span className="truncate" title={csv}>
                  {csv}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
const StatusPill = ({ status }) => {
  const s = (status || "").toLowerCase();
  if (s === "pending") return <img src="/Svg/pending.svg" alt="Pending" />;
  if (s === "received" || s === "valid") {
    return (
      <div className="inline-flex items-center gap-1 rounded-[16px] bg-[#ECFDF3] px-2 py-[2px]">
        <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#14BA6D]" />
        <span className="font-inter text-[12px] text-[#667085]">Received</span>
      </div>
    );
  }

  return <span className="text-[12px] text-[#667085]">-</span>;
};

const CollegeAccessTable = ({ data, tab, onOpenDecision, onViewReason }) => {
  const isValid = tab === "Valid MOU";

  const renderReasonCell = (row, ext) => {
    const status = ext ? ext.status : row.status;

    const s = (status || "").toLowerCase();

    if (s === "hold" || s === "rejected") {
      return (
        <button
          className="min-w-[120px] h-[28px] bg-[#f2f4f7] rounded-full px-3 text-[#364254] text-[12px] hover:cursor-pointer"
          onClick={() => onViewReason(row)}
        >
          View Reason
        </button>
      );
    }
    return <span className="text-[12px] text-[#667085]">-</span>;
  };

  const renderExtendedBlock = (row, extKey) => {
    const ext = row.extended?.find((e) => e.key === extKey);
    if (!ext) {
      return Array(10)
        .fill(null)
        .map((_, i) => (
          <td
            key={`${extKey}-${i}`}
            className="px-[10px] py-[10px] text-[#667085]"
          >
            -
          </td>
        ));
    }
    return (
      <>
        <td className="px-[12px] py-[10px] text-[#101828] text-nowrap hover:cursor-pointer">
          <CsvDropdown csvs={ext.uploadedCsv} rowId={row.id} extKey={ext.key} />
        </td>
        <td className="px-[10px] py-[10px]">{ext.startDate || "-"}</td>
        <td className="px-[10px] py-[10px]">{ext.endDate || "-"}</td>
        <td className="px-[10px] py-[10px]">{ext.services ?? "-"}</td>
        <td className="px-[10px] py-[10px]">{ext.totalUsers ?? "-"}</td>
        <td className="px-[10px] py-[10px]">{ext.usersUploaded ?? "-"}</td>
        <td className="px-[10px] py-[10px]">{ext.pricePerUser ?? "-"}</td>
        <td className="px-[10px] py-[10px]">
          <StatusPill status={ext.paymentStatus} />
        </td>
        <td className="px-[10px] py-[10px]">{renderReasonCell(row, ext)}</td>
        <td className="px-[10px] py-[10px]">
          <div className="flex gap-2">
            <button
              onClick={() => onOpenDecision(row, "approve")}
              className="min-w-[90px] h-[26px] rounded-[16px] bg-[#f2f4f7] px-3 text-[12px] text-[#364254] hover:cursor-pointer"
            >
              Approve
            </button>
            {isValid && (
              <button
                onClick={() => onOpenDecision(row, "hold")}
                className="min-w-[90px] h-[26px] rounded-[16px] bg-[#f2f4f7] px-3 text-[12px] text-[#364254] hover:cursor-pointer"
              >
                Hold
              </button>
            )}
            <button
              onClick={() => onOpenDecision(row, "reject")}
              className="min-w-[90px] h-[26px] rounded-[16px] bg-[#f2f4f7] px-3 text-[12px] text-[#364254] hover:cursor-pointer"
            >
              Reject
            </button>
          </div>
        </td>
      </>
    );
  };
  return (
    <div className="overflow-x-auto rounded-lg border border-[#EAECF0] bg-white">
      <table className="min-w-full table-fixed text-sm font-light text-gray-700 text-nowrap font-inter">
        <thead className="bg-[#FCFCFD] border-b border-[#EAECF0]">
          <tr className="whitespace-nowrap">
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[220px]"
            >
              Name
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[140px]"
            >
              Corporate Code
            </th>
            <th
              colSpan={4}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] bg-[#336EE7] text-white"
            >
              Contact Person
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[160px]"
            >
              MOU Document
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[140px]"
            >
              Start Date
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[140px]"
            >
              End Date
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[140px]"
            >
              No. of Users
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[220px]"
            >
              Default Service
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[200px]"
            >
              Price per User
            </th>
            <th
              rowSpan={2}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] w-[160px]"
            >
              Total Price
            </th>
            <th
              colSpan={10}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] bg-[#47B944] text-white"
            >
              Extended CSV 1
            </th>
            <th
              colSpan={10}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] bg-[#6E59A5] text-white"
            >
              Extended CSV 2
            </th>
            <th
              colSpan={10}
              className="px-[12px] h-[44px] text-left font-semibold text-[12px] bg-[#8B5CF6] text-white"
            >
              Extended CSV 3
            </th>
          </tr>
          <tr className="whitespace-nowrap">
            <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085] bg-[#FCFCFD]">
              Name
            </th>
            <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085] bg-[#FCFCFD]">
              Designation
            </th>
            <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085] bg-[#FCFCFD]">
              Phone
            </th>
            <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085] bg-[#FCFCFD]">
              Email
            </th>
            {Array(3)
              .fill(null)
              .map((_, i) => (
                <React.Fragment key={i}>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Uploaded CSV
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Start Date
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    End Date
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Services
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Total Users
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Users Uploaded
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Price per User
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Payment Status
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Reason
                  </th>
                  <th className="h-[34px] px-[10px] font-medium text-[12px] text-[#667085]">
                    Request Action
                  </th>
                </React.Fragment>
              ))}
          </tr>
        </thead>
        <tbody className="font-normal text-[14px] text-center">
          {data.map((row) => (
            <tr key={row.id} className="border-b border-[#EAECF0]">
              <td className="px-[12px] py-[10px] font-medium text-[#101828]">
                {row.name}
              </td>
              <td className="px-[12px] py-[10px]">{row.corporateCode}</td>
              <td className="px-[10px] py-[10px]">{row.contact?.name}</td>
              <td className="px-[10px] py-[10px]">
                {row.contact?.designation}
              </td>
              <td className="px-[10px] py-[10px]">{row.contact?.phone}</td>
              <td className="px-[10px] py-[10px]">{row.contact?.email}</td>
              <td className="px-[10px] py-[10px]">{row.mouDocument}</td>
              <td className="px-[10px] py-[10px]">{row.startDate}</td>
              <td className="px-[10px] py-[10px]">{row.endDate}</td>
              <td className="px-[10px] py-[10px]">{row.default?.noOfUsers}</td>
              <td className="px-[10px] py-[10px]">{row.default?.services}</td>
              <td className="px-[10px] py-[10px]">
                {row.default?.pricePerUser}
              </td>
              <td className="px-[10px] py-[10px]">{row.totalPrice}</td>
              {renderExtendedBlock(row, "ext1")}
              {renderExtendedBlock(row, "ext2")}
              {renderExtendedBlock(row, "ext3")}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CollegeAccessTable;
