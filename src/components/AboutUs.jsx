import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <div className="about-us-container landing-page">
      <h1>Paradise Nursery</h1>

      <p>
        Welcome to Paradise Nursery. We are an online plant shop dedicated to
        bringing nature into your home with high-quality indoor and outdoor plants.
      </p>

      <p>
        Our mission is to promote greener living by offering affordable,
        healthy, and beautiful plants that improve air quality and enhance
        your environment.
      </p>

      <Link to="/plants">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default AboutUs;