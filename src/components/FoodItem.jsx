export default function FoodItem({ food , setFoodId}) {
  return (
    <div className="w-80 rounded-lg shadow-[0px_0px_10px_rgb(0,0,0,0.2)] mb-4">
      <img className="w-full p-1" src={food.image} alt="food-image" />
      <h1 className="text-center text-xl">{food.title}</h1>
      <div className="button-container flex justify-center">
        <button onClick={() => {setFoodId(food.id) }} className="text-md mb-4 bg-green-600 p-2 rounded-md text-white">
          View Recipe
        </button>
      </div>
    </div>
  );
}
