
"use client";

import { useState } from "react";

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Workers",
    "Departments",
    "Attendance",
    "Shift Management",
    "Canteen Wallet",
    "Transactions",
    "Reports",
    "Settings"
  ];

  const stats = [
    { title: "Total Workers", value: "1,250", icon: "👷" },
    { title: "Present Today", value: "1,080", icon: "✅" },
    { title: "Absent Today", value: "170", icon: "❌" },
    { title: "Departments", value: "12", icon: "🏭" }
  ];

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#f1f5f9",
      fontFamily: "Arial"
    }}>
      <aside style={{
        width: "230px",
        background: "#101d35",
        color: "white",
        padding: "22px 15px"
      }}>
        <h2>🏭 WorkForce</h2>
        <p style={{color:"#94a3b8"}}>Management System</p>

        {menu.map(item => (
          <div
            key={item}
            onClick={() => setActive(item)}
            style={{
              padding: "13px",
              marginTop: "8px",
              cursor: "pointer",
              borderRadius: "8px",
              background: active === item ? "#2563eb" : "transparent"
            }}
          >
            {item}
          </div>
        ))}
      </aside>

      <main style={{flex:1, padding:"30px"}}>
        <h1>{active}</h1>
        <p style={{color:"#64748b"}}>
          Welcome to your Admin Dashboard
        </p>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",
          gap:"18px",
          marginTop:"30px"
        }}>
          {stats.map((item) => (
            <div key={item.title} style={{
              background:"white",
              padding:"22px",
              borderRadius:"12px",
              boxShadow:"0 2px 8px #00000010"
            }}>
              <h2>{item.icon} {item.value}</h2>
              <p style={{color:"#64748b"}}>{item.title}</p>
            </div>
          ))}
        </div>

        <div style={{
          background:"white",
          marginTop:"30px",
          padding:"25px",
          borderRadius:"12px"
        }}>
          <h2>Workforce Overview</h2>
          <p>Total registered workers: 1,250</p>
          <p>Workers present: 1,080</p>
          <p>Workers absent: 170</p>
          <p>Active departments: 12</p>
        </div>

      </main>
    </div>
  );
}
