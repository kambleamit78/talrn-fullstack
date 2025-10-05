// client/src/components/TalrnSignup.jsx
import React, { useState } from "react";
import "./TalrnSignup.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const TalrnSignup = () => {
  const [userType, setUserType] = useState("Individual");
  const [formData, setFormData] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOTP, setEnteredOTP] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send OTP (calls backend)
  const handleSendOTP = async () => {
    // prefer email for backend; if using phone you need SMS backend (not included)
    if (!formData.email) {
      alert("Please enter your email!");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok && data.success) {
        setOtpSent(true);
        alert("OTP sent to your email!");
      } else {
        alert(data.message || "Failed to send OTP. Check server logs.");
      }
    } catch (err) {
      setLoading(false);
      console.error("Send OTP error:", err);
      alert("Server error while sending OTP. Is backend running?");
    }
  };

  // Verify OTP (calls backend)
  const handleVerifyOTP = async () => {
    if (!enteredOTP) {
      alert("Please enter the OTP you received.");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp: enteredOTP }),
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok && data.success) {
        setOtpVerified(true);
        alert("OTP verified successfully!");
      } else {
        alert(data.message || "Invalid OTP. Try again.");
      }
    } catch (err) {
      setLoading(false);
      console.error("Verify OTP error:", err);
      alert("Server error while verifying OTP.");
    }
  };

  // Register (optional: posts user data to backend /register)
  const handleRegister = async () => {
    // Basic front validations
    if (!formData.firstName || !formData.lastName || !formData.city) {
      alert("Please fill required fields (First name, Last name, City).");
      return;
    }
    if (!otpVerified) {
      alert("Please verify OTP first.");
      return;
    }

    // If you have a backend /register endpoint, send data there. Otherwise just reset locally.
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, userType }),
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok && data.success) {
        alert("Registration successful!");
        // reset
        setFormData({});
        setOtpSent(false);
        setEnteredOTP("");
        setOtpVerified(false);
        setUserType("Individual");
      } else {
        // If you don't implement /register on server, fallback to local success
        alert(data?.message || "Registration failed or /register not implemented on server.");
      }
    } catch (err) {
      setLoading(false);
      console.error("Register error:", err);
      // fallback: local registration (useful if you don't have /register yet)
      alert("Could not reach server to save user. Registration considered successful locally.");
      setFormData({});
      setOtpSent(false);
      setEnteredOTP("");
      setOtpVerified(false);
      setUserType("Individual");
    }
  };

  return (
    <div className="signup-container">
      <h2>Create your Talrn Account</h2>
      <p className="description">
        Talrn is an exclusive network of the world's top talent.
      </p>

      <div className="user-type">
        <label>
          <input
            type="radio"
            name="userType"
            value="Individual"
            checked={userType === "Individual"}
            onChange={() => setUserType("Individual")}
          />
          Individual
        </label>
        <label>
          <input
            type="radio"
            name="userType"
            value="Organization"
            checked={userType === "Organization"}
            onChange={() => setUserType("Organization")}
          />
          Organization
        </label>
      </div>

      <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-row">
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName || ""}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName || ""}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleInputChange}
              disabled={otpSent}
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone || ""}
              onChange={handleInputChange}
              disabled={otpSent} // we prefer email for OTP in this example
            />
          </div>
        </div>

        <div className="form-group">
          <label>City *</label>
          <input
            type="text"
            name="city"
            value={formData.city || ""}
            onChange={handleInputChange}
          />
        </div>

        {userType === "Organization" && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label>Job Title *</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Organization Name *</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Website</label>
                <input
                  type="text"
                  name="website"
                  value={formData.website || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>CIN/GST</label>
                <input
                  type="text"
                  name="cin"
                  value={formData.cin || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Referral Code</label>
              <input
                type="text"
                name="referral"
                value={formData.referral || ""}
                onChange={handleInputChange}
              />
            </div>
          </>
        )}

        {!otpSent ? (
          <button type="button" className="btn-send" onClick={handleSendOTP} disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        ) : (
          <div className="otp-section">
            <label>Enter OTP *</label>
            <input
              type="number"
              value={enteredOTP}
              onChange={(e) => setEnteredOTP(e.target.value)}
            />
            <button type="button" className="btn-verify" onClick={handleVerifyOTP} disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        )}

        {otpVerified && (
          <button type="button" className="btn-register" onClick={handleRegister} disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        )}
      </form>
    </div>
  );
};

export default TalrnSignup;
