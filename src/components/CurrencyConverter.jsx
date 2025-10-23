import React, { useState, useEffect } from "react";
import "./CurrencyConverter.css";

function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState("");
  const [conversionRate, setConversionRate] = useState(null);
  const [error, setError] = useState(null);

  // Get currencies from API
  useEffect(() => {
    const apiKey = process.env.REACT_APP_ACCESS_KEY;
    const fetchCurrencies = async () => {
      try {
        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/${apiKey}/codes`
        );
        const data = await response.json();
        if (data.result === "success" && data.supported_codes) {
          setCurrencies(data.supported_codes.map(([code]) => code)); // Extract only currency codes
        } else {
          setError("System not responding");
        }
      } catch (err) {
        console.error("Error fetching currencies:", err);
        setError("System not responding");
      }
    };
    fetchCurrencies();
  }, []);

  // Calculate conversion
  useEffect(() => {
    const apiKey = process.env.REACT_APP_ACCESS_KEY;
    if (amount > 0 && fromCurrency && toCurrency) {
      const fetchConversion = async () => {
        try {
          const response = await fetch(
            `https://v6.exchangerate-api.com/v6/${apiKey}/pair/${fromCurrency}/${toCurrency}/${amount}`
          );
          const data = await response.json();
          //console.log("Conversion data:", data);
          setConvertedAmount(data.conversion_result?.toFixed(2) || "");
          setConversionRate(data.conversion_rate || null);
        } catch (err) {
          console.error("Error fetching conversion:", err);
          setConvertedAmount("");
        }
      };
      fetchConversion();
    }
    else {
      setConvertedAmount("");
      setConversionRate(null);
    }
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="currency-converter">
      <p>
        {amount >= 0
          ? `${amount} ${fromCurrency} is equal to ${amount === 1 ? conversionRate : convertedAmount} ${toCurrency}`
          : "Please enter a positive amount."}
      </p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="div-setAmount">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />

        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>

      <div className="div-convertedAmount">
        <input
          type="text"
          value={convertedAmount}
          readOnly
          placeholder="0"
        />

        <select
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default CurrencyConverter;
