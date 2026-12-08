
import React from "react";
import { createRoot } from "react-dom/client";
import LoanEmiCalculator from "./LoanEmiCalculator.jsx";
import "./styles.css";

function App() {
  return (
    <div className="page-shell">
      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan repayment.</p>
      <LoanEmiCalculator />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
