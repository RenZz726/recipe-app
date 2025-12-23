import { useState, useEffect } from "react";
import ItemList from "./ItemList";
export default function FoodDetails({ foodId }) {
  const [food, setFood] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
  const API_KEY = import.meta.env.VITE_API_KEY.trim();

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await res.json();
      console.log(data);
      setFood(data);
      setIsLoading(false);
    }
    fetchFood();
  }, [foodId]);

  return (
    <div className="max-w-md rounded-lg shadow-[0px_0px_10px_rgb(0,0,0,0.2)] p-4">
      <div>
        <h1 className="text-2xl text-center font-bold mb-4">{food.title}</h1>
        <img className="max-w-full" src={food.image} alt="" />
        <div className="flex flex-col mb-2">
          <span>
            Time: <strong>{food.readyInMinutes} mins</strong>
          </span>
          <span>
            Serves: <strong>{food.servings}</strong>{" "}
          </span>
          <span>{food.vegetarian ? "Vegetarian" : "Non-vegetarian"}</span>
          <span>
            $ <strong>{(food.pricePerServing / 100).toFixed(2)}</strong> per
            serving
          </span>
        </div>
        <div>
          <h3 className="font-bold text-lg">Ingredients</h3>
          <ItemList food={food} isLoading={isLoading} />
        </div>
        <div className="p-4">
          <h2 className="text-2xl text-center mb-3 font-serif">Instructions</h2>
          {isLoading ? (
            "Loading..."
          ) : (
            <p>
              <ol className="list-decimal text-gray-500 font-serif">
                {food.analyzedInstructions[0].steps.map((step) => (
                  <li>{step.step}</li>
                ))}
              </ol>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
