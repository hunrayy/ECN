import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./about.css";
import CountUp from "react-countup";
const About = () => {
  return (
    <div>
      <Navbar />

      {/* HERO SECTION */}
      {/* <section className="about-hero text-white d-flex">
  <div className="container hero-content">
    <h5 className="subtitle ">Our Story</h5>


    <p className="about-text mt-4">
      Misters of Nigeria, organized by <strong>The 97th Entertainment</strong>,
      is Nigeria’s premier male pageant platform that discovers, grooms,
      and empowers exceptional men to represent the nation globally while
      redefining modern masculinity through leadership, culture, and social impact.
    </p>
    
  </div>

  
</section> */}


    <h1 className="main-heading">
      {/* CROWNING <br /> <span>EXCELLENCE</span> */}
    </h1>




<section className="about-hero text-white d-flex">
  <div className="hero-bg"></div>

  <div className="container hero-content">
    <h5 className="fw-bold" style={{color: "#deab4d"}}>Our Story</h5>

    <h1 className="main-heading"></h1>

    <p className="about-text mt-4">
      Misters of Nigeria, organized by <strong>The 97th Entertainment</strong>,
      is Nigeria’s premier male pageant platform that discovers, grooms,
      and empowers exceptional men to represent the nation globally while
      redefining modern masculinity through leadership, culture, and social impact.
    </p>
  </div>
</section>




















       {/* PURPOSE SECTION */}
       <section className="py-1 text-white pt-5" style={{backgroundColor: "black"}}>
         <div className="container mb-5 px-5">
           <h2 className="fw-bold gold-text" data-aos="flip-up" data-aos-duration="1200">Our Purpose</h2>
         </div>

         <div className="container">
           <div className="row g-4">
             <div className="col-md-6" data-aos="fade-up">
               <div className="luxury-card p-4 rounded-4 h-100">
                 <h4 className="fw-bold">Mission</h4>
                 <p>
                   To empower young Nigerians with confidence, leadership
                   skills, and global representation opportunities through
                   a transformative pageant experience.
                 </p>
               </div>
             </div>

             <div className="col-md-6"  data-aos="fade-up">
               <div className="luxury-card p-4 rounded-4 h-100">
                 <h4 className="fw-bold">Vision</h4>
                 <p>
                   To become Africa’s most respected unisex pageant brand,
                   known for integrity, inclusivity, and national impact.
                 </p>
               </div>
             </div>

             <div className="col-md-6">
  <div className="luxury-card p-5 rounded-4 h-100">
    <h4 className="fw-bold mb-4 gold-text text-center" data-aos="flip-up" data-aos-duration="1200">Our Values</h4>

    <ul className="values-list">
      <li data-aos="fade-right" data-aos-duration="1200">Integrity in leadership and representation</li>
      <li data-aos="fade-right" data-aos-duration="1200" data-aos-delay="150">Excellence in performance and character</li>
      <li data-aos="fade-right" data-aos-duration="1200" data-aos-delay="300">Inclusivity across culture and background</li>
      <li data-aos="fade-right" data-aos-duration="1200" data-aos-delay="450">Empowerment through mentorship and growth</li>
      <li data-aos="fade-right" data-aos-duration="1200" data-aos-delay="600">Commitment to social impact and national pride</li>
    </ul>
  </div>
</div>

           </div>
         </div>
       </section>










       {/* WHAT WE STAND FOR */}
<section className="py-5 text-white" style={{backgroundColor: "black"}}>
  <div className="container">
    <h2 className="fw-bold gold-text mb-5 px-4" data-aos="flip-up" data-aos-duration="1200">What We Stand For</h2>

    <div className="row g-4">
      <div className="col-md-4" data-aos="fade-up" data-aos-duration="1200">
        <div className="stand-card p-4 rounded-4 h-100">
          <h5 className="fw-bold mb-3">Modern Masculinity</h5>
          <p>
            Redefining strength through character, leadership, and responsibility.
          </p>
        </div>
      </div>

      <div className="col-md-4" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="150">
        <div className="stand-card p-4 rounded-4 h-100">
          <h5 className="fw-bold mb-3">Cultural Pride</h5>
          <p>
            Celebrating Nigeria’s heritage while representing the nation globally.
          </p>
        </div>
      </div>

      <div className="col-md-4"  data-aos="fade-up" data-aos-duration="1200" data-aos-delay="300">
        <div className="stand-card p-4 rounded-4 h-100">
          <h5 className="fw-bold mb-3">Social Impact</h5>
          <p>
            Empowering titleholders to drive meaningful community transformation.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>











{/* IMPACT SECTION */}
<section className="impact-section text-white text-center py-5 bg-dark">
  <div className="container py-" >
    <div className="row g-4">

      <div className="col-md-3">
        <h2 className="gold-text fw-bold display-5">
           <CountUp
                start={30}
                end={36}
                duration={4}
                suffix="+"
                enableScrollSpy
                scrollSpyOnce
              />
        </h2>
        <p>Cultures Represented</p>
      </div>

      <div className="col-md-3">
        <h2 className="gold-text fw-bold display-5">
              <CountUp
                start={90}
                end={100}
                duration={4}
                suffix="+"
                enableScrollSpy
                scrollSpyOnce
              />
        </h2>
        <p>Contestants Groomed</p>
      </div>

      <div className="col-md-3">
        <h2 className="gold-text fw-bold display-5">
                        <CountUp
                start={5}
                end={10}
                duration={5}
                suffix="+"
                enableScrollSpy
                scrollSpyOnce
              />
        </h2>
        <p>International Appearances</p>
      </div>

    </div>
  </div>
</section>













      <Footer />
    </div>
  );
};

export default About;










































// import Navbar from "../../components/navbar/Navbar";
// import Footer from "../../components/footer/Footer";
// import "./about.css";

// const About = () => {
//   return (
//     <div>
//       <Navbar />

//       {/* HERO SECTION */}
//       <section className="about-hero d-flex align-items-center text-white">
//         <div className="container text-center">
//           <h1 className="display-2 fw-bold gold-text">
//             Elysian Crown Nigeria
//           </h1>
//           <p className="lead mt-4">
//             Nigeria’s Premier Unisex Pageant Celebrating Beauty, Leadership &
//             National Pride
//           </p>
//         </div>
//       </section>

//       {/* WHO WE ARE */}
//       <section className="py-5 bg-black text-white">
//         <div className="container">
//           <div className="row align-items-center g-5">
//             <div className="col-lg-6">
//               <img
//                 src="https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg"
//                 alt="Pageant Winner Crowned"
//                 className="img-fluid rounded-4 shadow-lg"
//               />
//             </div>

//             <div className="col-lg-6">
//               <h2 className="fw-bold mb-4 gold-text">Who We Are</h2>
//               <p>
//                 Elysian Crown Nigeria is a prestigious national unisex pageant
//                 platform dedicated to discovering exceptional young leaders.
//                 We celebrate stage presence, intelligence, advocacy, culture,
//                 and confidence.
//               </p>
//               <p>
//                 Our crown symbolizes excellence, responsibility, and national
//                 representation. We create ambassadors who inspire change.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PURPOSE SECTION */}
//       <section className="py-5 bg-dark text-white">
//         <div className="container text-center mb-5">
//           <h2 className="fw-bold gold-text">Our Purpose</h2>
//         </div>

//         <div className="container">
//           <div className="row g-4">
//             <div className="col-md-6">
//               <div className="luxury-card p-4 rounded-4 h-100">
//                 <h4 className="fw-bold">Mission</h4>
//                 <p>
//                   To empower young Nigerians with confidence, leadership
//                   skills, and global representation opportunities through
//                   a transformative pageant experience.
//                 </p>
//               </div>
//             </div>

//             <div className="col-md-6">
//               <div className="luxury-card p-4 rounded-4 h-100">
//                 <h4 className="fw-bold">Vision</h4>
//                 <p>
//                   To become Africa’s most respected unisex pageant brand,
//                   known for integrity, inclusivity, and national impact.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PAGEANT GALLERY */}
//       <section className="py-5 bg-black text-white">
//         <div className="container text-center mb-5">
//           <h2 className="fw-bold gold-text">Moments of Glory</h2>
//           <p>Runway elegance. Crowned champions. National pride.</p>
//         </div>

//         <div className="container">
//           <div className="row g-4">
//             <div className="col-md-4">
//               <img
//                 src="https://images.pexels.com/photos/2690323/pexels-photo-2690323.jpeg"
//                 alt="Pageant Runway"
//                 className="img-fluid rounded-4 shadow"
//               />
//             </div>

//             <div className="col-md-4">
//               <img
//                 src="https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg"
//                 alt="Crown Ceremony"
//                 className="img-fluid rounded-4 shadow"
//               />
//             </div>

//             <div className="col-md-4">
//               <img
//                 src="https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg"
//                 alt="Winner with Crown"
//                 className="img-fluid rounded-4 shadow"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="cta-section text-center text-white py-5">
//         <div className="container">
//           <h2 className="fw-bold mb-3">
//             The Crown Awaits You
//           </h2>
//           <p className="mb-4">
//             Step into the spotlight. Represent your state. Lead with purpose.
//           </p>
//           <button className="btn btn-gold px-5 py-3 rounded-pill fw-bold">
//             Apply Now
//           </button>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default About;
