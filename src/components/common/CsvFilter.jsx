// src/components/common/CsvFilter.jsx
// Thin wrapper that adapts your provided Filter component to work with the CSV slice state and actions
import React from "react";
import CsvFilterInner from "./FilterCsvInner";

const CsvFilter = () => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <CsvFilterInner />
    </div>
  );
};

export default CsvFilter;
