import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Bloom<span>ify.</span></h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#flowers">Flowers</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="nav-btn">Shop Now</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">FRESH FLOWERS, HAPPY MOMENTS</p>

          <h1>
            Say It With
            <span> Beautiful Flowers.</span>
          </h1>

          <p>
            Bring happiness to someone's day with our
            beautiful collection of fresh and handpicked flowers.
          </p>

          <button className="primary-btn">
            Explore Flowers →
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
            alt="Beautiful flower bouquet"
          />
        </div>
      </section>

      {/* Featured Flowers */}
<section className="flowers" id="flowers">
  <p className="tagline">OUR COLLECTION</p>

  <h2>Beautiful Flowers For You</h2>

  <p>
    Find the perfect flowers for every special occasion.
  </p>

  <div className="flower-grid">

    <div className="flower-card">
      <img
        src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500"
        alt="Pink roses"
      />
      <h3>Pink Roses</h3>
      <p>Beautiful flowers filled with love.</p>
      <h4>₹499</h4>
      <button>Shop Now</button>
    </div>

    <div className="flower-card">
      <img
        src="https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500"
        alt="Colorful tulips"
      />
      <h3>Colorful Tulips</h3>
      <p>Bright flowers for happy moments.</p>
      <h4>₹599</h4>
      <button>Shop Now</button>
    </div>

    <div className="flower-card">
      <img
        src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500"
        alt="White flowers"
      />
      <h3>White Blooms</h3>
      <p>Elegant flowers for special days.</p>
      <h4>₹699</h4>
      <button>Shop Now</button>
    </div>

  </div>
</section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Bloomify</h2>
        <p>
          We believe every flower tells a story.
          Our mission is to make every moment special
          with fresh, beautiful and carefully selected flowers.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <div className="features">
          <div className="feature">
            <h3>🌷 Fresh Flowers</h3>
            <p>Freshly picked flowers every day.</p>
          </div>

          <div className="feature">
            <h3>🚚 Fast Delivery</h3>
            <p>Beautiful flowers delivered to your door.</p>
          </div>

          <div className="feature">
            <h3>💝 Made With Love</h3>
            <p>Every bouquet is prepared with care.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Let's Make Someone Smile!</h2>
        <p>Have a question? We'd love to hear from you.</p>
        <button className="primary-btn">Contact Us</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Bloom<span>ify.</span></h2>
        <p>Making every moment bloom with happiness.</p>
        <p>© 2026 Bloomify. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;