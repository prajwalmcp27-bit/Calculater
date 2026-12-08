import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function calculateLoan(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }
  const factor = Math.pow(1 + monthlyRate, months);
  const emi = principal * monthlyRate * factor / (factor - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years");

  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureValue = Number(tenure);
  const months = unit === "years" ? tenureValue * 12 : tenureValue;

  const errors = {
    amount: amount.trim() === "" || !Number.isFinite(principal) || principal <= 0
      ? "Enter a loan amount greater than 0." : "",
    rate: rate.trim() === "" || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100
      ? "Enter an annual rate from 0% to 100%." : "",
    tenure: tenure.trim() === "" || !Number.isFinite(tenureValue) || tenureValue <= 0 ||
      !Number.isInteger(months) || months > 600
      ? "Enter a valid tenure (maximum 50 years)." : ""
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateLoan(principal, annualRate, months);
  }, [hasErrors, principal, annualRate, months]);

  const update = (setter) => (event) => setter(event.target.value);

  return (
    <section className="calculator" aria-label="Loan EMI calculator">
      <div className="form-panel">
        <div className="panel-heading">
          <div>
            <span className="step-label">LOAN DETAILS</span>
            <h2>Calculate your EMI</h2>
          </div>
          <span className="calculator-icon" aria-hidden="true">₹</span>
        </div>

        <div className="field">
          <label htmlFor="loan-amount">Loan amount</label>
          <div className="input-wrap">
            <span aria-hidden="true">₹</span>
            <input id="loan-amount" type="number" min="1" step="1000"
              value={amount} onChange={update(setAmount)} aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? "amount-error" : undefined} />
          </div>
          {errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
        </div>

        <div className="field">
          <label htmlFor="interest-rate">Annual interest rate</label>
          <div className="input-wrap">
            <input id="interest-rate" type="number" min="0" max="100" step="0.1"
              value={rate} onChange={update(setRate)} aria-invalid={!!errors.rate}
              aria-describedby={errors.rate ? "rate-error" : undefined} />
            <span aria-hidden="true">%</span>
          </div>
          {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
        </div>

        <div className="field">
          <label htmlFor="loan-tenure">Loan tenure</label>
          <div className="tenure-row">
            <div className="input-wrap tenure-input">
              <input id="loan-tenure" type="number" min="1" step="1"
                value={tenure} onChange={update(setTenure)} aria-invalid={!!errors.tenure}
                aria-describedby={errors.tenure ? "tenure-error" : undefined} />
            </div>
            <select aria-label="Tenure unit" value={unit} onChange={update(setUnit)}>
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          {errors.tenure && <small className="error" id="tenure-error">{errors.tenure}</small>}
          <small className="hint">Maximum tenure: 600 months (50 years).</small>
        </div>
      </div>

      <div className="result-panel" aria-live="polite">
        <span className="step-label light">YOUR REPAYMENT SUMMARY</span>
        {result ? (
          <>
            <p className="result-caption">Your monthly EMI</p>
            <div className="emi-value">{currency.format(result.emi)}</div>
            <div className="result-divider" />
            <div className="result-line">
              <span>Total interest</span>
              <strong>{currency.format(result.totalInterest)}</strong>
            </div>
            <div className="result-line">
              <span>Total payment</span>
              <strong>{currency.format(result.totalPayment)}</strong>
            </div>
            <div className="result-line">
              <span>Loan principal</span>
              <strong>{currency.format(principal)}</strong>
            </div>
            <p className="result-note">Calculated using the standard reducing-balance EMI formula.</p>
          </>
        ) : (
          <div className="invalid-state">
            <span className="invalid-mark">!</span>
            <strong>Check your loan details</strong>
            <p>Correct the highlighted fields to see your EMI estimate.</p>
          </div>
        )}
      </div>
    </section>
  );
}
