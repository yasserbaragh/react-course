import MealItem from "./MealItem";

export default function MealList({ meal }) {
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold">Meals List</h2>
      {/* Prop drilling continues */}
      <MealItem meal={meal} />
    </div>
  );
}