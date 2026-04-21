// TermsConditions.jsx

import React from "react";

function TermsConditions() {
  const containerStyle = {
    maxWidth: "900px",
    margin: "20px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#0f172a",
    color: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.5)"
  };

  const headingStyle = {
    color: "#38bdf8",
    marginTop: "20px"
  };

  const textStyle = {
    lineHeight: "1.6",
    marginTop: "10px"
  };

  const listStyle = {
    paddingLeft: "20px"
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ color: "#22c55e", textAlign: "center" }}>
        📘 Terms and Conditions
      </h1>

      <p style={textStyle}>
        <strong>Last Updated:</strong> 17 April 2026
      </p>

      <p style={textStyle}>
        Welcome to <strong>[Your App Name]</strong>. By accessing or using our
        Book Selling Application, you agree to the following Terms and
        Conditions.
      </p>

      <h2 style={headingStyle}>1. Acceptance of Terms</h2>
      <p style={textStyle}>
        By creating an account or using our platform, you agree to comply with
        these Terms. If you do not agree, please do not use the application.
      </p>

      <h2 style={headingStyle}>2. User Registration</h2>
      <ul style={listStyle}>
        <li>Users must provide accurate and complete information</li>
        <li>You are responsible for maintaining your account security</li>
        <li>Any activity under your account is your responsibility</li>
      </ul>

      <h2 style={headingStyle}>3. Buying and Selling Books</h2>
      <ul style={listStyle}>
        <li>
          Sellers must provide correct details (price, condition, description)
        </li>
        <li>Buyers agree to pay the listed price</li>
        <li>
          The platform acts only as a mediator between buyers and sellers
        </li>
      </ul>

      <h2 style={headingStyle}>4. Payments and Transactions</h2>
      <ul style={listStyle}>
        <li>All payments must be completed through approved methods</li>
        <li>We do not store sensitive payment information</li>
        <li>Refunds and cancellations are subject to app policy</li>
      </ul>

      <h2 style={headingStyle}>5. Prohibited Activities</h2>
      <ul style={listStyle}>
        <li>Sell pirated or illegal books</li>
        <li>Provide false or misleading information</li>
        <li>Engage in fraudulent or harmful activities</li>
        <li>Attempt to hack or disrupt the system</li>
      </ul>

      <h2 style={headingStyle}>6. Intellectual Property</h2>
      <p style={textStyle}>
        All content including logos, design, and text belongs to{" "}
        <strong>[Your App Name]</strong> and is protected by copyright laws.
      </p>

      <h2 style={headingStyle}>7. Account Suspension or Termination</h2>
      <p style={textStyle}>
        We reserve the right to suspend or terminate accounts that violate
        these terms without prior notice.
      </p>

      <h2 style={headingStyle}>8. Limitation of Liability</h2>
      <ul style={listStyle}>
        <li>We are not responsible for disputes between users</li>
        <li>We are not liable for technical errors, delays, or losses</li>
      </ul>

      <h2 style={headingStyle}>9. Privacy Policy</h2>
      <p style={textStyle}>
        Your use of the app is also governed by our Privacy Policy regarding
        data collection and usage.
      </p>

      <h2 style={headingStyle}>10. Changes to Terms</h2>
      <p style={textStyle}>
        We may update these Terms at any time. Continued use of the app means
        you accept the updated Terms.
      </p>

      <h2 style={headingStyle}>11. Contact Us</h2>
      <p style={textStyle}>
        Email: [your@email.com] <br />
        Phone: [Your Number]
      </p>
    </div>
  );
}

export default TermsConditions;