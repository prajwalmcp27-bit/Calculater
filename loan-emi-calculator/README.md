# Loan EMI Calculator

A responsive React loan EMI calculator built with Vite. Enter a principal amount, annual interest rate, and tenure to see the estimated monthly EMI, total interest, and total repayment.

## Features

- React functional component with live calculations
- Inputs for loan amount, annual interest rate, and tenure in years or months
- Validation for empty, negative, non-numeric, and out-of-range values
- Supports 0% interest
- Indian Rupee formatting and responsive layout
- Accessible labels and live result announcements

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For monthly interest rate `r`, principal `P`, and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

The monthly rate is annual interest rate divided by 12 and by 100. When the rate is 0%, EMI is simply `P / n`.

## Notes

This is an estimate using a standard reducing-balance repayment formula. Actual lender schedules may vary due to fees, rate changes, rounding, or other loan terms.
