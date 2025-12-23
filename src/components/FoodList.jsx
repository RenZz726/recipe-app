import FoodItem from "./FoodItem";
export default function FoodList({ foodData, setFoodId }) {
  return (
    <div className="ml-16">
      {foodData.map((food) => (
        <FoodItem setFoodId={setFoodId} food={food} />
      ))}
    </div>
  );
}
