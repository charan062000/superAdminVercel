import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRevenueSearchTerm,
  setRevenueCurrentPage,
  openRevenueFilterPopup,
  setRevenueEntity,
} from "../../features/Revenue/revenueSlice";
import ServiceRevenueTable from "./ServiceRevenueTable";
import RevenueFilter from "./RevenueFilter"; // Use the generic filter

import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon";

const ServiceRevenueTableContainer = () => {
  const dispatch = useDispatch();
  const {
    searchTerm,
    currentPage,
    rowsPerPage,
    revenueData = {},
    filters = {},
    showFilterPopup,
  } = useSelector((state) => state.revenue);

  // Set the entity type to 'service' for this container
  useEffect(() => {
    dispatch(setRevenueEntity("service"));
  }, [dispatch]);

  const servicesData = revenueData.service || [];

  // Filtering logic (search + filter popup values)
  const filteredData = servicesData.filter((item) => {
    const s = (searchTerm || "").toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(s);

    const matchesFilterName =
      !filters.name ||
      item.name.toLowerCase().includes(filters.name.toLowerCase());
    const matchesMin =
      !filters.minAmount || item.totalAmount >= Number(filters.minAmount);
    const matchesMax =
      !filters.maxAmount || item.totalAmount <= Number(filters.maxAmount);

    return matchesSearch && matchesFilterName && matchesMin && matchesMax;
  });

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;

  // Simple CSV export for current filtered rows
  const downloadCSV = (rows) => {
    const header = ["Name", "Total Users", "Total Amount"];
    const csv = [
      header.join(","),
      ...rows.map((r) => `${r.name},${r.totalUsers},${r.totalAmount}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute("download", "services_revenue.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full">
      <div className="flex w-full h-[91px] border border-[#eaecf0] rounded-[20px] bg-[#ffffff] items-center justify-between px-6">
        <div>
          <p className="font-inter font-medium text-[18px] text-[#101828]">
            Revenue by Services
          </p>
          <p className="font-inter text-[14px] text-[#667085]">
            Total users and revenue generated per service.
          </p>
        </div>

        <div className="flex gap-[16px]">
          <div className="flex items-center border px-3 rounded-md bg-[#f9f9f9]">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by service name"
              value={searchTerm || ""}
              onChange={(e) => dispatch(setRevenueSearchTerm(e.target.value))}
              className="ml-2 bg-transparent outline-none"
            />
          </div>

          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md"
            onClick={() => dispatch(openRevenueFilterPopup())}
          >
            <FilterIcon /> Filter
          </button>

          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md"
            onClick={() => downloadCSV(filteredData)}
          >
            <ExportIcon /> Export
          </button>
        </div>
      </div>

      {filteredData.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <img src="/TableIcons/nodata.png" alt="No Data" />
        </div>
      ) : (
        <ServiceRevenueTable data={currentRows} />
      )}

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

export default ServiceRevenueTableContainer;
