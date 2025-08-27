import React from "react";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#1a1616",
        color: "white",
        padding: "40px 20px",
        marginTop: "40px",
      }}
    >
      {/* Top Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        {/* Left Links */}
        <div style={{ lineHeight: "2" }}>
          <p>About Us</p>
          <p>Mitao Bhook</p>
          <p>Mitao Bhook - Scholarship</p>
          <p>Privacy Policy</p>
          <p>Careers</p>
        </div>

        {/* Center Logo + Socials */}
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "red", fontWeight: "bold" }}>KFC</h2>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
            <FaYoutube size={28} />
            <FaInstagram size={28} />
            <FaFacebook size={28} />
          </div>
        </div>

        {/* Right Section */}
        <div style={{ lineHeight: "2", textAlign: "right" }}>
          <p>Contact Us</p>
          <p>Store Locator</p>
          <p>Track Order</p>
          <p>Terms & Conditions</p>
          <div style={{ marginTop: "10px" }}>
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              style={{ height: "40px", marginRight: "10px" }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              style={{ height: "40px" }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        style={{
          borderTop: "1px solid #333",
          paddingTop: "15px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          fontSize: "14px",
        }}
      >
        <p>© 2025 KFC. All rights reserved</p>
        <p>
          Powered by <span style={{ color: "red" }}>SimpleX Technology Solutions</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
