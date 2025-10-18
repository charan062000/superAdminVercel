import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRevenueSearchTerm,
  setRevenueCurrentPage,
  setRevenueEntity,
  openRevenueFilterPopup,
} from "../../features/Revenue/revenueSlice";
import RevenueTable from "./RevenueTable";
import RevenueFilter from "./RevenueFilter";
import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon";

const RevenueTableContainer = () => {
  const dispatch = useDispatch();
  const {
    entityType, // "college" or "corporate"
    searchTerm,
    currentPage,
    rowsPerPage,
    showFilterPopup,
    revenueData,
    filters,
  } = useSelector((state) => state.revenue);

  // Apply basic search filter by name
  let filteredData = (revenueData[entityType] || []).filter((item) =>
    (item.name || "").toLowerCase().includes((searchTerm || "").toLowerCase())
  );

  // Apply advanced filters if provided
  if (filters) {
    if (filters.name) {
      const s = filters.name.toLowerCase();
      filteredData = filteredData.filter((r) =>
        (r.name || "").toLowerCase().includes(s)
      );
    }
    if (filters.code) {
      const c = filters.code.toLowerCase();
      filteredData = filteredData.filter((r) =>
        (r.code || "").toLowerCase().includes(c)
      );
    }
    if (filters.minAmount) {
      const min = Number(filters.minAmount);
      filteredData = filteredData.filter(
        (r) => Number(r.totalAmount || 0) >= min
      );
    }
    if (filters.maxAmount) {
      const max = Number(filters.maxAmount);
      filteredData = filteredData.filter(
        (r) => Number(r.totalAmount || 0) <= max
      );
    }
  }

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;

  // Simple CSV export (current filtered rows)
  const downloadCSV = (rows) => {
    const header =
      entityType === "college"
        ? ["Name", "College Code", "Type", "Total Students", "Total Amount"]
        : ["Name", "Corporate Code", "Type", "Total Employees", "Total Amount"];

    const csv = [
      header.join(","),
      ...rows.map((r) =>
        entityType === "college"
          ? `${r.name},${r.code},${r.type},${r.totalStudents},${r.totalAmount}`
          : `${r.name},${r.code},${r.type},${r.totalEmployees},${r.totalAmount}`
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute(
      "download",
      entityType === "college"
        ? "revenue_colleges.csv"
        : "revenue_corporates.csv"
    );
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full">
      {/* Header & Actions */}
      <div className="flex w-full h-[91px] border border-[#eaecf0] rounded-[20px] bg-[#ffffff] items-center justify-between px-6">
        <div>
          <p className="font-inter font-medium text-[18px] text-[#101828]">
            List of Revenue of{" "}
            {entityType === "college" ? "College" : "Corporate"}
          </p>
          <p className="font-inter text-[14px] text-[#667085]">
            {entityType === "college"
              ? "Revenue details for registered colleges."
              : "Revenue details for corporate clients."}
          </p>
        </div>

        <div className="flex gap-[16px]">
          {/* Search */}
          <div className="flex items-center border px-3 rounded-md bg-[#f9f9f9]">
            <SearchIcon />
            <input
              type="text"
              placeholder={`Search by ${entityType} name`}
              value={searchTerm}
              onChange={(e) => dispatch(setRevenueSearchTerm(e.target.value))}
              className="ml-2 bg-transparent outline-none"
            />
          </div>

          {/* Entity Type Filter */}
          <select
            value={entityType}
            onChange={(e) => dispatch(setRevenueEntity(e.target.value))}
            className="border px-4 py-2 rounded-md"
          >
            <option value="college">College</option>
            <option value="corporate">Corporate</option>
          </select>

          {/* Advanced Filter Button */}
          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md"
            onClick={() => dispatch(openRevenueFilterPopup())}
          >
            <FilterIcon /> Filter
          </button>

          {/* Export Button */}
          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md"
            onClick={() => downloadCSV(filteredData)}
          >
            <ExportIcon /> Export
          </button>
        </div>
      </div>

      {/* Table */}
      {filteredData.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <img src="/TableIcons/nodata.png" alt="No Data" />
        </div>
      ) : (
        <RevenueTable data={currentRows} entityType={entityType} />
      )}

      {/* Pagination */}
      {filteredData.length > 0 && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() =>
              currentPage > 1 &&
              dispatch(setRevenueCurrentPage(currentPage - 1))
            }
            className="py-2 px-4 border rounded-md disabled:opacity-50"
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              currentPage < totalPages &&
              dispatch(setRevenueCurrentPage(currentPage + 1))
            }
            className="py-2 px-4 border rounded-md disabled:opacity-50"
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {/* Render the self-contained filter popup */}
      {showFilterPopup && <RevenueFilter />}
    </div>
  );
};

export default RevenueTableContainer;
