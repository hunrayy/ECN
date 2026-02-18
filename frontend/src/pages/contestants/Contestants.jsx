import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./contestants.css";
import ContestantsListing from "../../components/contestantsListing/ContestantsListing";


// Example contestants data
// const contestants = [
//   {
//     id: 1,
//     name: "John Doe",
//     state: "Lagos",
//     bio: "Passionate about community development and modeling.",
//     image: "/contestants/john.jpg",
//   },
//   {
//     id: 2,
//     name: "Jane Smith",
//     state: "Abuja",
//     bio: "Loves culture, arts, and public speaking.",
//     image: "/contestants/jane.jpg",
//   },
//   {
//     id: 3,
//     name: "Michael Obi",
//     state: "Rivers",
//     bio: "Ambitious and athletic with a flair for leadership.",
//     image: "/contestants/michael.jpg",
//   },
//   // add more contestants as needed
// ];

const Contestants = () => {
  return (
    <>
      <Navbar />

      {/* <section className="contestants-hero text-center py-5">
        <div className="container">
          <h1 className="contestants-title">
            Meet the Contestants <span>ECN 2026</span>
          </h1>
          <p className="contestants-subtitle">
            Discover the amazing talents and stories from across Nigeria.
          </p>
        </div>
      </section> */}

      <section className="contestants-hero text-center py-5">
  <div className="container">
    <h1 className="contestants-title">
      Nigeria's Finest <span>ECN 2026</span> Contestants
    </h1>
    <p className="contestants-subtitle">
      These extraordinary men and women represent talent, leadership, and culture from every corner of Nigeria.
      Join us as we showcase their journey, achievements, and passion.
    </p>
  </div>
</section>


{/* <section className="container">
  <ContestantsListing adminDashboard={false} />
</section> */}

    <div className="contestants-listings-container">
      <h1 className="display-5 fw-bold text-center">MEET THE CONTESTANTS</h1>
      <p className="mb-4" style={{fontSize: "20px", textAlign: "center", fontWeight: "600", color: "#aaa"}}>
        Vote for your favorite and help them win the crown
      </p>
      <ContestantsListing adminDashboard={false} />  
    </div>


      {/* <section className="contestants-grid py-5">
        <div className="container">
          <div className="grid">
            {contestants.map((c) => (
              <div key={c.id} className="contestant-card">
                <div className="contestant-image">
                  <img src={c.image} alt={c.name} />
                </div>
                <div className="contestant-info">
                  <h3>{c.name}</h3>
                  <span className="state">{c.state}</span>
                  <p>{c.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <Footer />
    </>
  );
};

export default Contestants;
