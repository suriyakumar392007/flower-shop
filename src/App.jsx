import React, { useState } from "react";
import "./App.css";
import FlowerDetails from "./FlowerDetails";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Bloom<span>ify.</span></h2>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#flowers">Flowers</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#flowers" className="nav-btn">Shop Now</a>
    </nav>
  );
}

function Hero() {
  return (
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

        <a href="#flowers" className="primary-btn">
          Explore Flowers →
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
          alt="Beautiful flower bouquet"
        />
      </div>
    </section>
  );
}


function Flowers() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    {
      name: "Red Rose Bouquet",
      price: "₹499",
      category: "Roses",
      image: "https://res.cloudinary.com/dizexseir/image/upload/v1627283611/ProImages/vgr6t2tz1uzurb25s1a6.jpg",
      description: "Romantic red roses, perfect for expressing love.",
    },
    {
      name: "Pink Roses",
      price: "₹599",
      category: "Roses",
      image: "https://cdn1.igp.com/f_auto%2Cq_auto%2Ct_pnopt20prodlp/products/p-bunch-of-15-pink-roses-4820-m.jpg",
      description: "Beautiful pink roses filled with sweetness.",
    },
    {
      name: "Colorful Tulips",
      price: "₹699",
      category: "Tulips",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600",
      description: "Bright and colorful tulips for happy moments.",
    },
    {
      name: "White Lilies",
      price: "₹799",
      category: "Lilies",
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600",
      description: "Elegant white lilies for special occasions.",
    },
    {
      name: "Sunflower Bouquet",
      price: "₹549",
      category: "Sunflowers",
      image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
      description: "Sunny flowers that bring joy and positivity.",
    },
    {
      name: "Purple Orchids",
      price: "₹899",
      category: "Orchids",
      image: "https://images.unsplash.com/photo-1674737365933-7b3506d4bda5?auto=format&fit=crop&w=600&q=80",
      description: "Premium orchids for elegant celebrations.",
    },
    {
      name: "Mixed Flower Bouquet",
      price: "₹999",
      category: "Mixed",
      image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600",
      description: "A lovely combination of fresh seasonal flowers.",
    },
    {
      name: "White Jasmine",
      price: "₹299",
      category: "Jasmine",
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600",
      description: "Fragrant jasmine flowers for beautiful moments.",
    },
    {
      name: "Pink Gerbera",
      price: "₹449",
      category: "Gerberas",
      image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600",
      description: "Cheerful gerbera flowers for every celebration.",
    },
  ];

  const categories = [
    "All",
    "Roses",
    "Tulips",
    "Lilies",
    "Sunflowers",
    "Orchids",
    "Mixed",
    "Jasmine",
    "Gerberas",
  ];

  const filteredProducts = products.filter((flower) => {
  const matchesCategory =
    activeCategory === "All" ||
    flower.category === activeCategory;

  const matchesSearch =
    flower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flower.category.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});
  return (
    <section className="flowers" id="flowers">
      <p className="tagline">OUR COLLECTION</p>

      <h2>Beautiful Flowers For You</h2>

      <p>Find the perfect flowers for every special occasion.</p>
      {/* Flower Search Bar */}
<div className="flower-search">
  <span>🔍</span>
  <input
    type="text"
    placeholder="Search your favourite flowers..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  {searchTerm && (
    <button onClick={() => setSearchTerm("")}>
      ✕
    </button>
  )}
</div>

      {/* Flower Category Filters */}
      <div className="flower-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Flower Product Grid */}
      <div className="flower-grid">
        {filteredProducts.map((flower) => (
          <div className="flower-card" key={flower.name}>
            <img src={flower.image} alt={flower.name} />

            <h3>{flower.name}</h3>

            <p>{flower.description}</p>

            <h4>{flower.price}</h4>

            <a
              className="shop-link"
              href={`/flower-details?name=${encodeURIComponent(
                flower.name
              )}&price=${encodeURIComponent(
                flower.price
              )}&image=${encodeURIComponent(
                flower.image
              )}&description=${encodeURIComponent(
                flower.description
              )}`}
            >
              View Details →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <h2>About Bloomify</h2>
      <p>
        We believe every flower tells a story.
        Our mission is to make every moment special
        with fresh, beautiful and carefully selected flowers.
      </p>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    ["🌷 Fresh Flowers", "Freshly picked flowers every day."],
    ["🚚 Fast Delivery", "Beautiful flowers delivered to your door."],
    ["💝 Made With Love", "Every bouquet is prepared with care."]
  ];

  return (
    <section className="why-us">
      <h2>Why Choose Us?</h2>

      <div className="features">
        {features.map(([title, description]) => (
          <div className="feature" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Let's Make Someone Smile!</h2>
      <p>Have a question? We'd love to hear from you.</p>

      <a href="mailto:hello@bloomify.com" className="primary-btn">
        Contact Us
      </a>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubscribe(event) {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing! 🌸");
    setEmail("");
  }

  return (
    <section className="newsletter">
      <h2>Stay In Bloom!</h2>

      <p>
        Subscribe to receive flower updates and special offers.
      </p>

      <form onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit">Subscribe</button>
      </form>

      {message && <p className="newsletter-message">{message}</p>}
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <h2>Bloom<span>ify.</span></h2>
      <p>Making every moment bloom with happiness.</p>
      <p>© 2026 Bloomify. All rights reserved.</p>
    </footer>
  );
}
function ScrollToTop() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleScrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <>
      {isVisible && (
        <button
          className="scroll-top"
          onClick={handleScrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </>
  );
}
function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Oops! Page Not Found</h2>

      <p>
        Looks like this page has wandered away like a flower in the wind.
      </p>

      <a href="/" className="primary-btn">
        Back to Home
      </a>

      <div className="not-found-flower">🌸</div>
    </div>
  );
}

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  const isFlowerDetailsPage =
    window.location.pathname === "/flower-details";

  const isHomePage = window.location.pathname === "/";

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // PLACE 1: Flower Details Page
  if (isFlowerDetailsPage) {
    return <FlowerDetails />;
  }

  // PLACE 2: 404 Page
  if (!isHomePage) {
    return <NotFound />;
  }

  // PLACE 3: Loading Screen
  if (isLoading) {
    return (
      <div className="loader">
        <div className="loader-flower">🌸</div>
        <h2>Bloomify</h2>
        <p>Loading beautiful moments...</p>
      </div>
    );
  }

  // PLACE 4: Home Page
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Flowers />
      <About />
      <WhyChooseUs />
      <Contact />
      <Newsletter />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
