"client side rendering"
import React from "react";
import Link from "next/link";

const Header = (props) => {
  return (
    <>
      <div className="displey-flex bg-amber-200 flex justify-between items-center">
        
        <h2>Logo</h2>
        <div className="bg-amber-100 flex  justify-center p-4 gap-2">
          <Link href="/About"> About </Link>
          <Link href="/Product"> Product </Link>    
          <Link href="/Courses"> Course </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
