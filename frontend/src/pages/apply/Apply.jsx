import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./apply.css"
import { Link } from "react-router-dom";
const Apply = () => {
  return (
    <>
      <Navbar />

      <section className="apply-hero d-flex align-items-center justify-content-center text-center">
        <div className="apply-card">
          <h5 className="apply-subtitle">Elysian Crown Nigeria</h5>

          <h1 className="apply-title">
            Applications for <span> ECN 2026</span> Are Currently Closed
          </h1>

          <p className="apply-text">
            Thank you for your interest in Elysian Crown Nigeria.
            Applications for the 2026 edition are currently closed.
            Please stay connected with us for announcements regarding
            the next application window.
          </p>

          <Link to="/" className="apply-btn">
            Return Home
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Apply;
