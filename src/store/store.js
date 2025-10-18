import { configureStore } from "@reduxjs/toolkit";
import mouReducer from "../features/mou/mouSlice";
import csvReducer from "../features/csv/csvSlice";

import revenueReducer from "../features/Revenue/revenueSlice";
import collegeAccessReducer from "../features/collegeAccess/collegeAccessSlice";
import corporateAccessReducer from "../features/corporateAccess/corporateAccessSlice";
import filtersReducer from "../features/filter/filterSlice";
import defaultPricingReducer from "../features/defaultPricing/defaultPricingSlice";
// import rowOverridesReducer from "../features/rowOverrides/rowOverridesSlice";
const store = configureStore({
  reducer: {
    mou: mouReducer,
   
    csv: csvReducer,
    revenue: revenueReducer,
   
    collegeAccess: collegeAccessReducer,
    corporateAccess: corporateAccessReducer,
    filters: filtersReducer,
    defaultPricing: defaultPricingReducer,
    // rowOverrides: rowOverridesReducer,
  },
});

export default store;
