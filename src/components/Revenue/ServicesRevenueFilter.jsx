import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  closeServicesRevenueFilterPopup,
  setServicesRevenueFilterValues,
  clearServicesRevenueFilters,
} from "../../features/Revenue/servicesRevenueSlice";

const ServicesRevenueFilter = () => {
  const dispatch = useDispatch();
  const { showFilterPopup, filters = {} } = useSelector(
    (state) => state.servicesRevenue || {}
  );

  if (!showFilterPopup) return null;

  const handleChange = (field, value) =>
    dispatch(setServicesRevenueFilterValues({ name: field, value }));

  return (
    <div
      className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-white/30 z-50"
      onClick={() => dispatch(closeServicesRevenueFilterPopup())}
    >
      <div
        className="bg-white rounded-lg shadow-lg p-6 w-[350px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Filter by Services</h2>
          <button
            className="text-gray-500 hover:text-red-500"
            onClick={() => dispatch(closeServicesRevenueFilterPopup())}
          >
            ✕
          </button>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Service Name</label>
          <input
            type="text"
            value={filters.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Min Amount</label>
          <input
            type="number"
            value={filters.minAmount || ""}
            onChange={(e) => handleChange("minAmount", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Max Amount</label>
          <input
            type="number"
            value={filters.maxAmount || ""}
            onChange={(e) => handleChange("maxAmount", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => dispatch(clearServicesRevenueFilters())}
            className="px-3 py-1 border rounded"
          >
            Clear
          </button>
          <button
            onClick={() => dispatch(closeServicesRevenueFilterPopup())}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesRevenueFilter;
