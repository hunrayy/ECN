



import Logo from "../Logo/Logo"
import { Link } from "react-router-dom"
import "./footer.css"
import { useState, useEffect } from "react"
const Footer = () => {
  const [year, setYear] = useState(null)
  useEffect(()=> {
    const date = new Date().getFullYear()
    setYear(date)
  }, [])
    return <div>
      <footer className="footer">
  <div className="container">
    <div className="footer-section">
      <Logo />
      {/* <p>beautybykiara</p> */}
    </div>
    <div className="footer-section">
      <h4>Elysian Crown Nigeria</h4>
        <p>
    Celebrating beauty, talent, and empowerment across Nigeria. Join us as we
    inspire and showcase the next generation of exceptional men and women.
  </p>
    </div>

    <div className="footer-section">
      <h4>Quick links</h4>
      <ul>
        <li><Link to='/collections/all/?category=All Products'>Home</Link></li>
        <li><Link to='/pages/contact'>About</Link></li>
        <li><Link to='/pages/contact'>Contact us</Link></li>

        <li><a href="#">FAQs</a></li>
        <li><Link to='/pages/contact'>Contestants</Link></li>
      </ul>
    </div>

    <div className="footer-section">
      <h4>Social Links</h4>
      {/* <ul> */}
    <div style={{marginBottom: "10px"}}><a href="https://www.instagram.com/beauty_bykiaraa/" target="_blank" className="social-icon"><i className="fa-brands fa-instagram"></i> Instagram</a></div>

    <a href="https://www.tiktok.com/@beauty_bykiara"  target="_blank" className="social-icon"><i className="fa-brands fa-tiktok"></i> Tiktok</a>

{/* 
        <li><Link to='/policies/shipping-policy'>Shipping Policy</Link></li>
        <li><Link to='/policies/delivery-policy'>Delivery policy</Link></li>
        <li><Link to='/policies/refund-policy'>Refund policy</Link></li> */}
        {/* <li><a href="#">Best Sellers</a></li> */}
      {/* </ul> */}
    </div>
  </div>

  {/* <div className="footer-social">
    <a href="#" className="social-icon">Facebook</a>
    <a href="https://www.instagram.com/beauty_bykiaraa/" target="_blank" className="social-icon"><i className="fa-brands fa-instagram"></i> Instagram</a>
    <a href="https://www.tiktok.com/@beauty_bykiara"  target="_blank" className="social-icon"><i className="fa-brands fa-tiktok"></i> Tiktok</a>
    <a href="#" className="social-icon">YouTube</a>
  </div> */}

  <div className="footer-bottom">
    <p>&copy; {year} ECN. All Rights Reserved.</p>
    <p style={{fontSize: "12px"}}>
      Developed by <a href="https://www.linkedin.com/in/henry-okiyi-0246b6299/" className="my-link">Henry Okiyi</a>
    </p>
  </div>
</footer>
      
    </div>
}
export default Footer