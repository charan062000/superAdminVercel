import React from 'react'
import WhiteBoard from "../layouts/WhiteBoard";
import TopNav from "../layouts/navbar/Topnav";

import Couponmainpage from '../components/CouponManagement/Couponmainpage';

const CouponManagement = () => {
  return (
    <WhiteBoard>
      <div className="flex flex-col gap-[30px]">
              <TopNav>Coupoun Management</TopNav>
              <Couponmainpage/>
        
      </div>
    </WhiteBoard>
  );
}

export default CouponManagement