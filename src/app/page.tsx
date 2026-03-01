"use client";

import { useState, useEffect } from "react";

type Page =
  | "auth"
  | "home"
  | "dashboard"
  | "ai"
  | "tasks"
  | "rewards"
  | "about";

export default function InvestSphereV5() {
  const [page, setPage] = useState<Page>("auth");
  const [user, setUser] = useState("");
  const [coins, setCoins] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [spinResult, setSpinResult] = useState<number | null>(null);
  const [taskDone, setTaskDone] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("v5_user");
    const savedCoins = localStorage.getItem("v5_coins");

    if (savedUser) {
      setUser(savedUser);
      setPage("home");
    }
    if (savedCoins) setCoins(Number(savedCoins));
  }, []);

  const saveCoins = (value: number) => {
    setCoins(value);
    localStorage.setItem("v5_coins", String(value));
  };

  const login = () => {
    if (user) {
      localStorage.setItem("v5_user", user);
      setPage("home");
    }
  };

  const logout = () => {
    localStorage.clear();
    setPage("auth");
  };

  const aiPredict = () => {
    const options = [
      "Market likely to grow 📈",
      "High volatility expected ⚡",
      "Stable short-term movement 🔵",
      "Possible correction soon 📉",
    ];
    const random = options[Math.floor(Math.random() * options.length)];
    setPrediction(random);
  };

  const spinWheel = () => {
    const reward = Math.floor(Math.random() * 2000) + 500;
    setSpinResult(reward);
    saveCoins(coins + reward);
  };

  const completeTask = () => {
    if (!taskDone) {
      saveCoins(coins + 1500);
      setTaskDone(true);
    }
  };

  const renderPage = () => {
    switch (page) {
      case "auth":
        return (
          <div className="text-center space-y-6 max-w-md mx-auto">
            <h1 className="text-4xl font-bold">Login V5 AI Edition</h1>
            <input
              placeholder="Enter Username"
              className="w-full p-3 rounded bg-gray-800"
              onChange={(e) => setUser(e.target.value)}
            />
            <button
              onClick={login}
              className="w-full p-3 bg-purple-600 rounded-xl"
            >
              Enter Platform
            </button>
          </div>
        );

      case "home":
        return (
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
              Welcome {user}
            </h1>
            <h2 className="text-3xl text-green-400">{coins} Coins</h2>
          </div>
        );

      case "dashboard":
        return (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold">Live Market Chart</h1>

            {/* Fake Animated Chart */}
            <div className="w-full h-40 bg-gray-800 rounded-xl overflow-hidden relative">
              <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-green-500/40 to-transparent animate-pulse"></div>
            </div>

            <button
              onClick={() => saveCoins(coins + 500)}
              className="px-6 py-3 bg-green-600 rounded-xl"
            >
              Simulate Trade (+500)
            </button>
          </div>
        );

      case "ai":
        return (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold">AI Market Prediction</h1>
            <button
              onClick={aiPredict}
              className="px-6 py-3 bg-blue-600 rounded-xl"
            >
              Generate Prediction
            </button>
            {prediction && (
              <p className="text-xl text-yellow-400">{prediction}</p>
            )}
          </div>
        );

      case "tasks":
        return (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold">Daily Task</h1>
            <button
              disabled={taskDone}
              onClick={completeTask}
              className="px-6 py-3 bg-purple-600 rounded-xl"
            >
              {taskDone ? "Task Completed" : "Complete Task (+1500)"}
            </button>
          </div>
        );

      case "rewards":
        return (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold">Spin Wheel Reward</h1>
            <button
              onClick={spinWheel}
              className="px-8 py-3 bg-yellow-500 rounded-full"
            >
              Spin & Win
            </button>
            {spinResult && (
              <p className="text-2xl text-green-400">
                You won {spinResult} Coins!
              </p>
            )}
          </div>
        );

      case "about":
        return (
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">About V5 AI</h1>
            <p className="text-gray-400">
              InvestSphere V5 AI Edition is a demo investment simulation
              platform built using Next.js, TypeScript and Tailwind CSS.
              It includes AI-style predictions and gamified earning features.
              No real money involved.
            </p>
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">

      {page !== "auth" && (
        <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600">
          <h1 className="text-2xl font-bold">💎 InvestSphere V5 AI</h1>
          <div className="space-x-4">
            <button onClick={() => setPage("home")}>Home</button>
            <button onClick={() => setPage("dashboard")}>Market</button>
            <button onClick={() => setPage("ai")}>AI</button>
            <button onClick={() => setPage("tasks")}>Tasks</button>
            <button onClick={() => setPage("rewards")}>Rewards</button>
            <button onClick={() => setPage("about")}>About</button>
            <button onClick={logout} className="text-red-400">
              Logout
            </button>
          </div>
        </nav>
      )}

      <div className="p-10">{renderPage()}</div>

      <footer className="text-center p-6 bg-gray-900 border-t border-gray-700">
        © 2026 InvestSphere V5 AI | Demo Simulation Platform
      </footer>
    </main>
  );
}