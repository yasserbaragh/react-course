import React, { useState } from "react";
import MealList from "./components/MealList";

export default function App() {
  const [meal, setMeal] = useState("Spaghetti");

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">🍽 Meals App (Prop Drilling)</h1>
      <MealList meal={meal} />
    </div>
  );
}


