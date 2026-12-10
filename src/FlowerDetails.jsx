
import React from "react";
import "./App.css";

function FlowerDetails() {
  const params = new URLSearchParams(window.location.search);

  const name = params.get("name") || "Beautiful Flowers";
  const price = params.get("price") || "₹499";
  const image = params.get("image") || "";
  const description =
    params.get("description") || "Fresh flowers for special moments.";

  return (
    <div className="details-page">
      <nav className="details-navbar">
        <h2 className="logo">Bloom<span>ify.</span></h2>
        <a href="/" className="nav-btn">Back to Home</a>
      </nav>

      <section className="details-container">
        <div className="details-image">
          <img src={image} alt={name} />
        </div>

        <div className="details-content">
          <p className="tagline">BLOOMIFY COLLECTION</p>

          <h1>{name}</h1>

          <h2>{price}</h2>

          <p>{description}</p>

          <button className="primary-btn">
            Add to Cart
          </button>

          <br /><br />

          <a href="/" className="back-link">
            ← Continue Shopping
          </a>
        </div>
      </section>
    </div>
  );
}

export default FlowerDetails;
