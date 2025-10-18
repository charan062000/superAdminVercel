import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";
import Dashboard from "./pages/Dashboard";
import MouManagment from "./pages/MouManagment";
import CsvManagement from "./pages/CsvManagement";
import PriceServices from "./pages/PriceServices";
import CollegeAccess from "./pages/CollegeAccess";
import CorporateAccess from "./pages/CorporateAccess";
import StateAccess from "./pages/StateAccess";
import Revenue from "./pages/Revenue";
import BonusPack from "./pages/BonusPack";
import CouponManagement from "./pages/CouponManagement";

function App() {
  return (
    <div className="w-full h-screen flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto max-w-[2000px] p-[10px]">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/MOUManagment" element={<MouManagment />} />
          <Route path="/CSVManagement" element={<CsvManagement />} />
          <Route path="/Prices&Services" element={<PriceServices />} />

          <Route
            path="/CollegeAccess"
            element={<Navigate to="/CollegeAccess/valid" replace />}
          />

          <Route path="/CollegeAccess/:tab" element={<CollegeAccess />} />
          <Route
            path="/CorporateAccess"
            element={<Navigate to="/CorporateAccess/valid" replace />}
          />

          <Route path="/CorporateAccess/:tab" element={<CorporateAccess />} />
          <Route
            path="/StateAccess"
            element={<Navigate to="/StateAccess/valid" replace />}
          />

          <Route path="/StateAccess/:tab" element={<StateAccess />} />
          <Route path="/Bonuspack" element={<BonusPack />} />

          <Route path="/Revenue" element={<Revenue />} />
          <Route path="/couponmanagement" element={<CouponManagement />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
