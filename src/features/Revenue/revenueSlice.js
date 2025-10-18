import { createSlice } from "@reduxjs/toolkit";
import {
  computeRevenueByColleges,
  computeRevenueByCorporates,
  computeRevenueByServices,
} from "./revenueSelectors";

const initialState = {
  // Can be "college", "corporate", or "service"
  entityType: "college",
  searchTerm: "",
  currentPage: 1,
  rowsPerPage: 5,
  showFilterPopup: false,
  filters: {
    name: "",
    code: "",
    minAmount: "",
    maxAmount: "",
  },
  revenueData: {
    college: computeRevenueByColleges(),
    corporate: computeRevenueByCorporates(),
    service: computeRevenueByServices(),
  },
};

const revenueSlice = createSlice({
  name: "revenue",
  initialState,
  reducers: {
    setRevenueEntity: (state, action) => {
      state.entityType = action.payload;
      state.searchTerm = "";
      state.currentPage = 1;
      // Reset filters when entity type changes for a cleaner user experience
      state.filters = {
        name: "",
        code: "",
        minAmount: "",
        maxAmount: "",
      };
    },
    setRevenueSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setRevenueCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    openRevenueFilterPopup: (state) => {
      state.showFilterPopup = true;
    },
    closeRevenueFilterPopup: (state) => {
      state.showFilterPopup = false;
    },
    setRevenueFilterValues: (state, action) => {
      const { name, value } = action.payload;
      state.filters[name] = value;
    },
    clearRevenueFilters: (state) => {
      state.filters = {
        name: "",
        code: "",
        minAmount: "",
        maxAmount: "",
      };
      state.currentPage = 1;
    },
    refreshRevenueData: (state) => {
      state.revenueData.college = computeRevenueByColleges();
      state.revenueData.corporate = computeRevenueByCorporates();
      state.revenueData.service = computeRevenueByServices();
      state.currentPage = 1;
    },
  },
});

export const {
  setRevenueEntity,
  setRevenueSearchTerm,
  setRevenueCurrentPage,
  openRevenueFilterPopup,
  closeRevenueFilterPopup,
  setRevenueFilterValues,
  clearRevenueFilters,
  refreshRevenueData,
} = revenueSlice.actions;

export default revenueSlice.reducer;
