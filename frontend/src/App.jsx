import { useState, useEffect } from "react"
import localforage from "localforage"
import axios from "axios"
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.headers.common["ngrok-skip-browser-warning"] = "true";

import Home from "./pages/home/Home"
import Cart from "./pages/cart/Cart"
import Login from "./pages/login/Login"
import Identification from "./pages/identification/Identification"
import Register from "./pages/register/Register"
import SingleProduct from "./pages/singleProduct/singleProduct"
import { Route, Routes } from "react-router-dom"
import CartProvider from "./pages/cart/CartContext"
import PageNotFound from "./pages/pageNotFound/PageNotFound"
import AdminDashboard from "./pages/adminDashboard/AdminDashboard"
import PaymentSuccess from "./pages/paymentSuccess/PaymentSuccess"
import AdminLogin from "./pages/adminLogin/AdminLogin"
import VerifyEmailCode from "./pages/verifyEmailCode/VerifyEmailCode"
import ForgotPassword from "./pages/forgotPassword/ForgotPassword"
import ResetPassword from "./pages/resetPassword/ResetPassword"
import ContactUs from "./pages/contactUs/ContactUs"
import { AuthProvider } from "./components/AuthContext/AuthContext"
import CheckOut from "./pages/checkOut/CheckOut"
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
import UserAccount from "./pages/userAccount/UserAccount"
import AllProducts from "./pages/allProducts/AllProducts"
import AdminForgotPassword from "./pages/adminForgotPassword/AdminForgotPassword"
import AdminResetPassword from "./pages/adminResetPassword/AdminResetPassword"
import Policies from "./pages/policies/Policies"




import AOS from "aos";
import "aos/dist/aos.css";


import About from "./pages/about/About"
import Faq from "./pages/faq/Faq"
import Apply from "./pages/apply/Apply"
import Contestants from "./pages/contestants/Contestants"
import VoteForCandidate from "./pages/voteForCandidate/VoteForCandidate"
import PaymentVerification from "./pages/PaymentVerification/PaymentVerification"
import { Toaster } from "sonner";

function App() {



  const dynamicRoute = import.meta.env.VITE_ADMIN_DYNAMIC_ROUTE


  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // 👈 plays only once
    });
  }, []);

  return (
    <>
      <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            // zIndex: 99999,
            backgroundColor: "#fff",
            color: "#000",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            paddingTop: "20px",
            paddingBottom: "20px",
          },  
        }}
      />
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/frequently-asked-questions" element={<Faq />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/contestants" element={<Contestants />} />
            <Route path="/vote-for/:name/contestant-number/:contestant_number" element={<VoteForCandidate />} />
            <Route path={"verify-payment"} element={<PaymentVerification />} />


            {/* Admin Routes */}
            <Route path="/ECN/Shimmering/Moonlight/admin/login" element={<AdminLogin />} />
            <Route path={`/admin/dashboard/${dynamicRoute}`} element={<AdminDashboard />} />







            <Route path="/collections/:category" element={<AllProducts />} />
            <Route path="/product/:productId" element={<SingleProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products/checkout" element={<CheckOut />} />
            <Route path="/payment-status" element={<PaymentSuccess />} />
            <Route path="/identification/" element={<Identification />} />
            <Route path="/email-verification/:token" element={<VerifyEmailCode />} />
            <Route path="/login" element={<Login />} />
            <Route path="/accounts/password/reset" element={<ForgotPassword />} />
            <Route path='/accounts/password/reset/reset-password/:token' element={<ResetPassword />} />
            <Route path="/user-account" element={<UserAccount />} />
            <Route path="/register/:token" element={<Register />} />
            <Route path="/pages/contact" element={<ContactUs />} />
            <Route path="/policies/:policy" element={<Policies />} />
            {/* <Route path="/beautybykiara/admin/dashboard/eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqb2huc21pdGhAZ21haWwuY29tIjoiam9obnNtaXRoQGdtYWlsLmNvbSIsImpvaG4iOiJqb2hu" element={<AdminDashboard />} /> */}
            <Route path="/accounts/password/reset/admin/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaXJzdG5hbWUiOiJIZW5yeSIsImxhc3RuY" element={<AdminForgotPassword />} />
            <Route path="/admin/accounts/password/reset/reset-password/:token" element={<AdminResetPassword />} />
            <Route path="/page-not-found" element={<PageNotFound />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
          <ToastContainer />
        </CartProvider>
      </AuthProvider>
    </>
  )
}

export default App
