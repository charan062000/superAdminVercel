// features/revenue/servicesRevenueSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { computeRevenueByServices } from "./revenueSelectors";

const initialState = {
  searchTerm: "",
  currentPage: 1,
  rowsPerPage: 5,
  showFilterPopup: false,
  filters: {
    name: "",
    minAmount: "",
    maxAmount: "",
  },
  servicesData: computeRevenueByServices(),
};

const servicesRevenueSlice = createSlice({
  name: "servicesRevenue",
  initialState,
  reducers: {
    setServicesRevenueSearchTerm(state, action) {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setServicesRevenueCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    openServicesRevenueFilterPopup(state) {
      state.showFilterPopup = true;
    },
    closeServicesRevenueFilterPopup(state) {
      state.showFilterPopup = false;
    },
    setServicesRevenueFilterValues(state, action) {
      const { name, value } = action.payload;
      state.filters[name] = value;
    },
    clearServicesRevenueFilters(state) {
      state.filters = { name: "", minAmount: "", maxAmount: "" };
      state.currentPage = 1;
    },
    // Optional: recompute if entities can change at runtime
    refreshServicesRevenue(state) {
      state.servicesData = computeRevenueByServices();
      state.currentPage = 1;
    },
  },
});

export const {
  setServicesRevenueSearchTerm,
  setServicesRevenueCurrentPage,
  openServicesRevenueFilterPopup,
  closeServicesRevenueFilterPopup,
  setServicesRevenueFilterValues,
  clearServicesRevenueFilters,
  refreshServicesRevenue,
} = servicesRevenueSlice.actions;

export default servicesRevenueSlice.reducer;
