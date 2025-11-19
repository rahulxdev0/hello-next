import React from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="">
      <h1 className="text-purple-950 text-3xl p-4 bg-white">
        this is home layout
      </h1>
      <div>{children}</div>
    </div>
  );
};

export default HomeLayout;
