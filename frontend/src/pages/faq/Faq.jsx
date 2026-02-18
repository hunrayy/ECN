import { useState, useRef, useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./faq.css";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const answerRefs = useRef([]);

  
  const questions = [
    {
      question: "What is Elysian Crown Nigeria about?",
      answer:
        "Elysian Crown Nigeria is a prestigious pageant platform dedicated to empowering individuals through confidence, leadership, and community impact."
    },
    {
      question: "Who can participate?",
      answer:
        "Participation is open to eligible contestants who meet the age and entry requirements outlined during registration."
    },
    {
      question: "How do I register?",
      answer:
        "You can register through the official registration page. Complete the form and submit the required details before the deadline."
    },
    {
      question: "Is there a registration fee?",
      answer:
        "No. registration is completely free"
    },
    {
      question: "How does voting work?",
      answer:
        "Voting is conducted online. Supporters can vote for contestants during the voting window."
    },
    {
      question: "How are winners selected?",
      answer:
        "Winners are selected based on judges’ scores, public votes, and overall performance."
    }
  ];

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
  <Navbar />

  {/* Hero Section */}
  <section className="faq-hero">
    <h1 className="pt-5">Frequently Asked Questions</h1>
    <p>Everything you need to know about Elysian Crown Nigeria.</p>
  </section>

  {/* FAQ Container */}
  <section className="faq-container">
    {questions.map((item, index) => (
      <div key={index} className={`faq-item ${activeIndex === index ? "active" : ""}`}>
        <div className="faq-question" onClick={() => toggle(index)}>
          <h3>{item.question}</h3>
          <span>{activeIndex === index ? "−" : "+"}</span>
        </div>

        <div
          ref={(el) => (answerRefs.current[index] = el)}
          className="faq-answer"
          style={{
            maxHeight: activeIndex === index ? `${answerRefs.current[index]?.scrollHeight}px` : "0px",
          }}
        >
          <p>{item.answer}</p>
        </div>
      </div>
    ))}
  </section>

  <Footer />
</div>

  );
};

export default Faq;























// import Navbar from "../../components/navbar/Navbar";
// import Footer from "../../components/footer/Footer";
// import "bootstrap/dist/css/bootstrap.min.css";
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// import "./faq.css";

// const carouselImages = [
//   "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg",
//   "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
//   "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg",
// ];

// const Faq = () => {
//   return (
//     <div className="faq-page">
//       <Navbar />

//       {/* FULL SCREEN CAROUSEL */}
//       <section className="faq-carousel">
//         <div
//           id="faqCarousel"
//           className="carousel slide carousel-fade"
//           data-bs-ride="carousel"
//           data-bs-interval="4000"
//         >
//           {/* INDICATORS */}
//           <div className="carousel-indicators">
//             {carouselImages.map((_, idx) => (
//               <button
//                 key={idx}
//                 type="button"
//                 data-bs-target="#faqCarousel"
//                 data-bs-slide-to={idx}
//                 className={idx === 0 ? "active" : ""}
//                 aria-current={idx === 0 ? "true" : undefined}
//                 aria-label={`Slide ${idx + 1}`}
//               ></button>
//             ))}
//           </div>

//           {/* CAROUSEL IMAGES */}
//           <div className="carousel-inner">
//             {carouselImages.map((img, idx) => (
//               <div
//                 key={idx}
//                 className={`carousel-item ${idx === 0 ? "active" : ""}`}
//                 style={{
//                   backgroundImage: `url(${img})`,
//                   height: "100vh",
//                   backgroundSize: "cover",
//                   backgroundPosition: "center",
//                   transition: "opacity 1.5s ease-in-out",
//                 }}
//               ></div>
//             ))}
//           </div>

//           {/* CONTROLS */}
//           <button
//             className="carousel-control-prev"
//             type="button"
//             data-bs-target="#faqCarousel"
//             data-bs-slide="prev"
//           >
//             <span
//               className="carousel-control-prev-icon"
//               aria-hidden="true"
//             ></span>
//           </button>

//           <button
//             className="carousel-control-next"
//             type="button"
//             data-bs-target="#faqCarousel"
//             data-bs-slide="next"
//           >
//             <span
//               className="carousel-control-next-icon"
//               aria-hidden="true"
//             ></span>
//           </button>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Faq;

