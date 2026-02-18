import React, { useState, useEffect } from "react";
import Logo from "../../components/Logo/Logo";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../../components/loader/Loader";
import { useAuth } from "../../components/AuthContext/AuthContext";
import axios from "axios";
import "./adminLogin.css"
import { toast } from "sonner";
import { toastError } from "../../components/toast/toast";
const AdminLogin = () => {

  const navigate = useNavigate();
  const { user, loading, loginUser } = useAuth();
  const [pageLoading, setPageLoading] = useState(false)

  
useEffect(() => {
  if (!loading && user.is_user_logged) {
    if (user.user?.user === "admin" && user.user?.is_an_admin === 1) {
      navigate(`/admin/dashboard/${import.meta.env.VITE_ADMIN_DYNAMIC_ROUTE}`, { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  }
}, [user, loading, navigate]);

// Block render while auth is still loading
if (loading) {
  return null; // Or <Loader />
}

// Prevent showing login form if already logged in
if (user.is_user_logged) {
  return null;
}


 const handleGoogleLogin = () => {
  
    if (!window.google) {
      toast.error("We're having trouble connecting to Google. Please refresh the page and try again.");
      console.log("We're having trouble connecting to Google. Please refresh the page and try again.");
      return;
    }

    // Initialize Google OAuth client
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID, // Replace this
      scope: "email profile openid",
      callback: async (response) => {
         console.log("🔹 Google OAuth Response:", response); // <--- Log response here

        setPageLoading(true); // <-- show loader right when popup closes
        try {
          // Send token to backend
          const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/admin/google-login`, {
            token: response.access_token,
          });
          console.log('hdhnd')
          console.log(res)

          if (res.data.code == "success") {
            // Save authenticated user
            const adminDetails = res.data.data
            loginUser(adminDetails)
          
          } else {
            toastError(res.data.message || "Login failed")
          }
        } catch (err) {
          console.log("Google login error:", err);
            toastError("An error occurred while logging in.")
        }finally {
        setPageLoading(false); // <-- hide loader after request completes
      }
      },
    });

    // Trigger popup
    client.requestAccessToken();
  };

  return (
  <div>
    {pageLoading && <Loader />}
    <div style={{ padding: "20px", fontSize: "20px" }} className="d-md-none">
      <i className="fa-solid fa-arrow-left" onClick={() => navigate(-1)}></i>
    </div>

    <div className="login-page-container">
      <div className="login-page-wrapper">
        <Logo />
        <h3>Welcome Back!</h3>

        <div style={{ padding: "30px" }}>
          {/* Google OAuth Button */}
          <div className="d-grid">
            <button
              // className="btn btn-lg mt-4 admin-google-oauth-btn"
              className="mt-4 admin-google-oauth-btn"
              type="button"
              onClick={handleGoogleLogin} // your OAuth handler
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google Logo"
                style={{
                  width: "24px",
                  height: "24px",
                  marginRight: "10px",
                }}
              />
              <b>Continue with Google</b>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

};

export default AdminLogin;

