
import React, { useState } from 'react';

function App() {

  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const [emi, setEmi] = useState(0);
  const [interest, setInterest] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');

  function calculateEMI() {

    if (amount <= 0 || rate < 0 || rate > 100 || years <= 0 || years > 30) {
      setError('Please enter valid values');
      setEmi(0);
      setInterest(0);
      setTotal(0);
      return;
    }

    setError('');

    let months = years * 12;
    let monthlyRate = rate / 12 / 100;

    let monthlyEMI;

    if (monthlyRate === 0) {
      monthlyEMI = amount / months;
    } else {
      let power = Math.pow(1 + monthlyRate, months);

      monthlyEMI = amount * monthlyRate * power / (power - 1);
    }

    let totalAmount = monthlyEMI * months;
    let totalInterest = totalAmount - amount;

    setEmi(monthlyEMI);
    setInterest(totalInterest);
    setTotal(totalAmount);
  }

  return (
    <div className="page">

      <div className="calculator">

        <h1>Loan EMI Calculator</h1>

        <label>Loan Amount (₹)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <label>Interest Rate (%)</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
        />

        <label>Loan Tenure (Years)</label>
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
        />

        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {error && <p className="error">{error}</p>}

        <h2>Monthly EMI: ₹{emi.toFixed(2)}</h2>
        <h3>Total Interest: ₹{interest.toFixed(2)}</h3>
        <h3>Total Payment: ₹{total.toFixed(2)}</h3>

      </div>

    </div>
  );
}

export default App;
