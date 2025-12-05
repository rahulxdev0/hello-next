import React from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="">
      <div>{children}</div>
    </div>
  );
};

export default HomeLayout;
