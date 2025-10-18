import React, { useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";
import CorporateAccessContainer from "../components/CorporateAccess/CorporateAccessContainer";

const VALID_TABS = ["valid", "expire"];

const CorporateAccess = () => {
  const { tab } = useParams();
  const navigate = useNavigate();

  const active = useMemo(() => {
    const t = (tab || "").toLowerCase();
    return VALID_TABS.includes(t) ? t : "valid";
  }, [tab]);

  useEffect(() => {
    if (!VALID_TABS.includes((tab || "").toLowerCase())) {
      navigate("/CorporateAccess/valid", { replace: true });
    }
  }, [tab, navigate]);

  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
        <TopNav>Corporate Access</TopNav>

        {/* Tabs */}
        <div className="flex w-[350px] h-[33px] border-b-[2px] border-[#dcdcdc]">
          {VALID_TABS.map((t) => (
            <button
              key={t}
              onClick={() => navigate(`/CorporateAccess/${t}`)}
              className={`w-[183px] h-[33px] px-[35px] pb-[12px] gap-[15px] text-center leading-[100%] ${
                active === t
                  ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
                  : "text-gray-500"
              }`}
            >
              <p
                className={`font-inter w-[120px] h-[21px] text-[17px] font-semibold ${
                  active === t ? "text-[#5D5FEF]" : "text-gray-500"
                }`}
              >
                {t} MOU
              </p>
            </button>
          ))}
        </div>

        {/* Container */}
        <div className="mt-5">
          <CorporateAccessContainer activeTab={active} />
        </div>
      </div>
    </WhiteBoard>
  );
};

export default CorporateAccess;
