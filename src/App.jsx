import { useState } from "react";
import "./App.css";

function DeprivationAppreciationCalculator() {
  const [tokenValue, setTokenValue] = useState("");
  const [results, setResults] = useState([]);

  const calculateValues = () => {
    if (!tokenValue) {
      alert("Please enter a token value.");
      return;
    }

    const value = parseFloat(tokenValue);
    let tempResults = [];

    for (let i = 1; i <= 5; i++) {
      const deprivation = value - (i / 100) * value;
      const appreciation = value + (i / 100) * value;

      tempResults.push({
        percent: i,
        deprived: deprivation.toFixed(6),
        appreciated: appreciation.toFixed(6),
      });
    }

    setResults(tempResults);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-purple-700">
          Token Deprivation & Appreciation Calculator
        </h1>

        <div className="space-y-4">
          <Input
            label="Token Value"
            value={tokenValue}
            onChange={(e) => setTokenValue(e.target.value)}
            placeholder="e.g. 100"
          />

          <button
            onClick={calculateValues}
            className="w-full bg-purple-600 text-white text-base md:text-lg py-2.5 rounded-lg hover:bg-purple-700 transition"
          >
            Calculate
          </button>
        </div>

        {results.length > 0 && (
          <div className="bg-purple-50 rounded-lg p-4 space-y-4 border border-purple-200">
            {results.map((item) => (
              <div
                key={item.percent}
                className="flex flex-col md:flex-row justify-between md:items-center bg-white rounded-lg shadow-sm p-3 border border-gray-200"
              >
                <p className="text-gray-700 text-sm md:text-base">
                  <strong>{item.percent}% Deprivation:</strong>{" "}
                  <span className="text-red-600">${item.deprived}</span>
                </p>
                <p className="text-gray-700 text-sm md:text-base mt-2 md:mt-0">
                  <strong>{item.percent}% Appreciation:</strong>{" "}
                  <span className="text-green-600">${item.appreciated}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ✅ Reusable Input component
const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      {...props}
      type="number"
      step="any"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-purple-500"
    />
  </div>
);

export default DeprivationAppreciationCalculator;
