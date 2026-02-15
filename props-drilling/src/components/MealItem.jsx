export default function MealItem({ meal }) {
  return (
    <div className="p-2 mt-2 border rounded bg-gray-100">
      <p>Today’s meal is: <strong>{meal}</strong></p>
    </div>
  );
}
