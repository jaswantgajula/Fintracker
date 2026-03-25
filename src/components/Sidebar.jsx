import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdListAlt,
  MdAddCircleOutline,
  MdAccountBalanceWallet,
  MdInsights,
} from "react-icons/md";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: <MdDashboard size={24} /> },
    {
      path: "/transactions",
      label: "Transactions",
      icon: <MdListAlt size={24} />,
    },
    {
      path: "/transactions/new",
      label: "Add Expense",
      icon: <MdAddCircleOutline size={24} />,
    },
    {
      path: "/budget",
      label: "Budget",
      icon: <MdAccountBalanceWallet size={24} />,
    },
    { path: "/analytics", label: "Analytics", icon: <MdInsights size={24} /> },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-icon flex-center">
          <MdAccountBalanceWallet size={28} color="var(--accent-primary)" />
        </div>
        <h2>FinTrack</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
