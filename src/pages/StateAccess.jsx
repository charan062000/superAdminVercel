import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";
import NoExpireMou from "../components/Popups/ExpireMou/NoExpireMou";

const expireData = []; // empty

const tabs = ["valid", "expire"];

const StateAccess = () => {
  const { tab } = useParams();
  const navigate = useNavigate();

  const [active, setActive] = useState(
    tabs.includes(tab?.toLowerCase()) ? tab.toLowerCase() : "valid"
  );

  useEffect(() => {
    if (!tabs.includes(tab?.toLowerCase())) {
      navigate("/StateAccess/valid", { replace: true });
    } else {
      setActive(tab.toLowerCase());
    }
  }, [tab, navigate]);

  const handleTabClick = (tabName) => {
    setActive(tabName);
    navigate(`/StateAccess/${tabName}`);
  };

  // Render tab-specific content
  const renderTabContent = () => {
    if (active === "valid") {
      return <NoExpireMou type="Valid" />;
    } else if (active === "expire") {
      return expireData.length > 0 ? (
        <ExpireMouList />
      ) : (
        <NoExpireMou type="Expired" />
      );
    }
    return null;
  };
  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
        <TopNav>State Access</TopNav>

        {/* Tab Buttons */}
        <div className="flex w-[350px] h-[33px] border-b-[2px] border-[#dcdcdc]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`w-[183px] h-[33px] px-[35px] pb-[12px] gap-[15px] text-center leading-[100%] ${
                active === tab
                  ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
                  : "text-gray-500"
              }`}
            >
              <p
                className={`font-inter w-[120px] h-[21px] text-[17px] font-semibold ${
                  active === tab ? "text-[#5D5FEF]" : "text-gray-500"
                }`}
              >
                {tab} MOU
              </p>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-5">{renderTabContent()}</div>
      </div>
    </WhiteBoard>
  );
};
export default StateAccess;
