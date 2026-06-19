import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <div className="landing-page">
      <h1>Paradise Nursery</h1>
      <p>
        Welcome to Paradise Nursery. We provide beautiful houseplants that make
        your home greener and healthier.
      </p>

      <Link to="/plants">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default AboutUs;