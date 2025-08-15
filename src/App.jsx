import React, { useState } from 'react';

export default function App() {
  const [numShuttles, setNumShuttles] = useState(4);
  const [avgX, setAvgX] = useState(30);
  const [avgY, setAvgY] = useState(15);
  const [handlingTime, setHandlingTime] = useState(4);
  const [result, setResult] = useState(null);

  const calculateThroughput = () => {
    const cycleTime = avgX + avgY + handlingTime;
    const uphPerShuttle = 3600 / cycleTime;
    const totalUPH = uphPerShuttle * numShuttles;
    setResult(totalUPH.toFixed(2));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-blue-700 mb-4">4-Way Shuttle Throughput Calculator</h1>
        
        <label className="block mb-2 font-semibold">Number of Shuttles</label>
        <input type="number" value={numShuttles} onChange={(e) => setNumShuttles(Number(e.target.value))} className="w-full border p-2 rounded mb-4" />

        <label className="block mb-2 font-semibold">Avg. X Travel Time (sec)</label>
        <input type="number" value={avgX} onChange={(e) => setAvgX(Number(e.target.value))} className="w-full border p-2 rounded mb-4" />

        <label className="block mb-2 font-semibold">Avg. Y Travel Time (sec)</label>
        <input type="number" value={avgY} onChange={(e) => setAvgY(Number(e.target.value))} className="w-full border p-2 rounded mb-4" />

        <label className="block mb-2 font-semibold">Handling Time (sec)</label>
        <input type="number" value={handlingTime} onChange={(e) => setHandlingTime(Number(e.target.value))} className="w-full border p-2 rounded mb-4" />

        <button onClick={calculateThroughput} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Calculate
        </button>

        {result && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <strong>Total UPH:</strong> {result}
          </div>
        )}
      </div>
    </div>
  );
}
