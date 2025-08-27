import React from "react";
import { FaBars, FaShoppingBasket } from "react-icons/fa";

const Header = () => {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "black",
        padding: "10px 20px",
        color: "white",
      }}
    >
      {/* Left Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <FaBars size={24} />
        <h2 style={{ color: "red", fontWeight: "bold" }}>KFC</h2>
      </div>

      {/* Middle Section (Buttons) */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          style={{
            padding: "8px 20px",
            border: "1px solid red",
            borderRadius: "5px",
            backgroundColor: "transparent",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          DELIVERY
        </button>
        <button
          style={{
            padding: "8px 20px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#2d2d2d",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          PICKUP
        </button>
      </div>

      {/* Right Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <div style={{ position: "relative" }}>
          <FaShoppingBasket size={24} />
          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-10px",
              backgroundColor: "red",
              color: "white",
              borderRadius: "50%",
              fontSize: "12px",
              padding: "2px 6px",
            }}
          >
            0
          </span>
        </div>
        <button
          style={{
            backgroundColor: "red",
            border: "none",
            borderRadius: "5px",
            color: "white",
            padding: "8px 15px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          LOGIN
        </button>
      </div>
    </header>
  );
};

export default Header;
