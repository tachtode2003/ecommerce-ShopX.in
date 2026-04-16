import React from "react";
import Header from "../components/Header";
import FooterNav from "../components/FooterNav";

function Menu() {
  return (
    <>
      <Header />

      <div style={{ padding: 20 }}>
        <h2>Menu ☰</h2>
        <p>Settings, Help, About</p>
      </div>

      <FooterNav />
    </>
  );
}

export default Menu;