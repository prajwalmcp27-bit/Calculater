import React from "react";
import { createRoot } from "react-dom/client";
import LoanEmiCalculator from "./LoanEmiCalculator.jsx";
import "./styles.css";

function App() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <span className="eyebrow">PERSONAL FINANCE TOOL</span>
        <h1>Loan EMI Calculator</h1>
        <p>Plan your monthly repayments before you borrow.</p>
      </header>
      <LoanEmiCalculator />
      <footer>Estimates are for illustration and may differ from your lender’s final schedule.</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
