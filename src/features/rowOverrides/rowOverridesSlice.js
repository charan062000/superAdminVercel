// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
  
//   rows: {},
// };

// const rowOverridesSlice = createSlice({
//   name: "rowOverrides",
//   initialState,
//   reducers: {
//     ensureRow: (state, action) => {
//       const { rowId } = action.payload;
//       if (!state.rows[rowId]) {
//         state.rows[rowId] = { packagePrice: null, services: {} };
//       }
//     },
//     incrementRowService: (state, action) => {
//       const {
//         rowId,
//         serviceName,
//         incrementBy = 1,
//         baseQuantity,
//       } = action.payload;
//       if (!state.rows[rowId]) {
//         state.rows[rowId] = { packagePrice: null, services: {} };
//       }
//       const current =
//         state.rows[rowId].services[serviceName]?.quantity ?? baseQuantity ?? 0;
//       state.rows[rowId].services[serviceName] = {
//         quantity: current + incrementBy,
//       };
//     },
//     // Update per-row package price by delta (e.g., when incrementing services)
//     adjustRowPackagePrice: (state, action) => {
//       const { rowId, delta } = action.payload;
//       if (!state.rows[rowId]) {
//         state.rows[rowId] = { packagePrice: null, services: {} };
//       }
//       const current = state.rows[rowId].packagePrice ?? 0;
//       state.rows[rowId].packagePrice = current + delta;
//     },
//     // Explicitly set row package price (optional helper)
//     setRowPackagePrice: (state, action) => {
//       const { rowId, price } = action.payload;
//       if (!state.rows[rowId]) {
//         state.rows[rowId] = { packagePrice: null, services: {} };
//       }
//       state.rows[rowId].packagePrice = price;
//     },
//     // Clear overrides for a row (use default again)
//     clearRowOverrides: (state, action) => {
//       const { rowId } = action.payload;
//       delete state.rows[rowId];
//     },
//   },
// });

// export const {
//   ensureRow,
//   incrementRowService,
//   adjustRowPackagePrice,
//   setRowPackagePrice,
//   clearRowOverrides,
// } = rowOverridesSlice.actions;

// export default rowOverridesSlice.reducer;
