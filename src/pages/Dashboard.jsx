import React from "react";
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";
import TotalRevenue from "../components/Dashboard/TotalRevenue";

const Dashboard = () => {
  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
        <TopNav>DashBoard</TopNav>
        <TotalRevenue/>
      </div>
    </WhiteBoard>
  );
};

export default Dashboard;
