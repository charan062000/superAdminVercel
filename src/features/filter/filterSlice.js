import { createSlice } from "@reduxjs/toolkit";

const DEFAULTS = {
  contactName: "",
  totalPrice: "",
  users: "",
  paymentStatus: "",
  collegeCode: "",
};

const initialState = {
  open: {},
  values: {},
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    openFilter: (state, action) => {
      const { context } = action.payload || {};
      if (!context) return;
      state.open[context] = true;
      if (!state.values[context]) state.values[context] = { ...DEFAULTS };
    },
    closeFilter: (state, action) => {
      const { context } = action.payload || {};
      if (!context) return;
      state.open[context] = false;
    },
    setFilterValue: (state, action) => {
      const { context, name, value } = action.payload || {};
      if (!context || !name) return;
      if (!state.values[context]) state.values[context] = { ...DEFAULTS };
      state.values[context][name] = value;
    },
    setFilterValues: (state, action) => {
      const { context, values } = action.payload || {};
      if (!context || !values || typeof values !== "object") return;
      if (!state.values[context]) state.values[context] = { ...DEFAULTS };
      Object.assign(state.values[context], values);
    },
    clearFilter: (state, action) => {
      const { context } = action.payload || {};
      if (!context) return;
      state.values[context] = { ...DEFAULTS };
    },
    replaceFilter: (state, action) => {
      const { context, values } = action.payload || {};
      if (!context || !values || typeof values !== "object") return;
      state.values[context] = { ...DEFAULTS, ...values };
    },
    resetFilterContext: (state, action) => {
      const { context } = action.payload || {};
      if (!context) return;
      delete state.open[context];
      delete state.values[context];
    },
  },
});

export const {
  openFilter,
  closeFilter,
  setFilterValue,
  setFilterValues,
  clearFilter,
  replaceFilter,
  resetFilterContext,
} = filterSlice.actions;

export default filterSlice.reducer;

// Selectors: return references from state without creating new objects
export const selectFilterOpen = (state, context) =>
  Boolean(state.filters.open?.[context]);
export const selectFilterValues = (state, context) =>
  state.filters.values?.[context] || null;
