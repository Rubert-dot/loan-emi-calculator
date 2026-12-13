# Loan EMI Calculator
## Features

- Inputs for loan amount, annual interest rate, and tenure in years.
- Validates empty, negative, and out-of-range values.
- Calculates monthly EMI, total interest, and total repayment.
- Handles a 0% interest rate.
- Responsive layout for desktop and mobile.

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Extract this project and open the folder in a terminal.
3. Install dependencies:
   bash
   npm install
4. Start the development server:
   bash
   npm run dev
5. Open the local URL printed in the terminal (usually `http://localhost:5173`).
## EMI formula
For a monthly interest rate `r`, principal `P`, and number of monthly payments `n`:
`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`
The monthly rate is the annual interest rate divided by 12 and then by 100.
For a 0% interest rate, EMI is simply `P / n`.
