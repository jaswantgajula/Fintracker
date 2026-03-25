import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-area">
        <div className="topbar">
          {/* Topbar logic like user profile go here*/}
        </div>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
