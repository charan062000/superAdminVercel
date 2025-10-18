import React from "react";
import { FaRupeeSign, FaTicketAlt, FaUsers, FaChartLine } from "react-icons/fa";

const DashboardTab = () => {
  const stats = [
    {
      title: "Total Revenue",
      icon: <FaRupeeSign className="text-purple-500" />,
      value: "₹12,450",
      change: "+12.5% from last month",
      color: "text-green-500",
    },
    {
      title: "Active Coupons",
      icon: <FaTicketAlt className="text-purple-500" />,
      value: "24",
      change: "+3 from last month",
      color: "text-green-500",
    },
    {
      title: "Total Influencers",
      icon: <FaUsers className="text-purple-500" />,
      value: "18",
      change: "+2 from last month",
      color: "text-green-500",
    },
    {
      title: "Total Commissions",
      icon: <FaChartLine className="text-purple-500" />,
      value: "₹2,340",
      change: "+8.2% from last month",
      color: "text-green-500",
    },
  ];

  const recentUsage = [
    { name: "Sarah Johnson", code: "SARAH10", amount: "₹199", change: "+₹10" },
    { name: "Mike Chen", code: "MIKE15", amount: "₹119", change: "+₹5" },
    { name: "Priya Sharma", code: "PRIYA20", amount: "₹199", change: "+₹10" },
  ];

  return (
    <div className="p-6 w-full flex flex-col justify-center">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white shadow-sm rounded-xl p-5 flex flex-col justify-between border border-[#f1f1f1] hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-gray-700 text-[15px] font-medium">
                {stat.title}
              </h2>
              {stat.icon}
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{stat.value}</h1>
            <p className={`text-sm mt-1 ${stat.color}`}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Coupon Usage */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-[#f1f1f1]">
        <h2 className="text-[18px] font-semibold text-gray-900 mb-4">
          Recent Coupon Usage
        </h2>

        <div className="flex flex-col gap-4">
          {recentUsage.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 rounded-lg py-4 px-5 transition-all"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500">Code: {item.code}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-800">{item.amount}</p>
                <p className="text-sm text-green-500">{item.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
