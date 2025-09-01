import React, { useState } from "react";

if (!window.api) {
  // Dev fallback for running in browser without Electron
  (window as any).api = {
    ping: () => 'pong (browser fallback)',
    calculate: async (kwh: number, rate: number) =>
      `R${(kwh * rate).toFixed(2)} (browser fallback)`
  }
}

export default function App() {
  const [kwh, setKwh] = useState("");
  const [rate, setRate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState("");

  async function handleCalculate() {
    setError("");
    setResult("");

    if (!kwh || !rate) {
      setError("Please enter both kWh Utilised and Rate.");
      return;
    }

    const kwhVal = parseFloat(kwh);
    const rateVal = parseFloat(rate);

    if (isNaN(kwhVal) || isNaN(rateVal)) {
      setError("Both fields must be valid numbers.");
      return;
    }

    try {
      const res = await window.api.calculate(kwhVal, rateVal);
      setResult(res);
    } catch (err) {
      console.error("[renderer] calculate failed:", err);
      setError("Calculation failed.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-slate-100">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow p-8 space-y-6">
        <h1 className="text-2xl font-semibold">
          Electricity Charge Calculator
        </h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              kWh Utilised
            </label>
            <input
              type="number"
              value={kwh}
              onChange={(e) => setKwh(e.target.value)}
              className="mt-1 w-full rounded border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Rate (R / kWh)
            </label>
            <input
              type="number"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="mt-1 w-full rounded border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => alert(window.api?.ping?.() ?? "api not loaded")}
            className="px-3 py-1 bg-gray-500 text-white rounded"
          >
            Ping Test
          </button>
          <button
            onClick={handleCalculate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
          >
            Calculate
          </button>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          {result && (
            <p className="text-green-700 font-semibold">Charge: {result}</p>
          )}
        </div>
      </div>
    </div>
  );
}
