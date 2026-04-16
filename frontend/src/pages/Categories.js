import React from "react";
import Header from "../components/Header";
import FooterNav from "../components/FooterNav";

function Categories() {
  return (
    <>
      <Header />

      <div className="category-card">

  <h3>🎬 Movies</h3>

  <button
    onClick={() =>
      window.open("https://vegamovies.wedding/", "_blank")
    }
    className="category-btn"
  >
    Watch Movies
  </button>

</div>
      <FooterNav />
    </>
  );
}

export default Categories;