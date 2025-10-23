import React from "react";
import CurrencyConverter from "./components/CurrencyConverter";
import "./App.css";

function App() {
    return (
        <div className="app">
            <h1>Currency Converter</h1>
            <CurrencyConverter />
        </div>
    );
}

export default App;