import { Link } from "react-router-dom";

import React from "react";

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p>EMPOWER • EDUCATE • SUPPORT</p>

        <h1>
          Every Woman Deserves
          <br />
          to Be Heard.
        </h1>

        <p>
          Your trusted space to discover women's rights,
          government schemes, helplines and support organizations.
          Knowledge is the first step towards empowerment.
        </p>

       <Link to="/categories" className="primary-btn">
  Explore Categories →
</Link>
      </div>
    </section>
  );
}

export default Home;