import Item from "./Item";
export default function ItemList({ food, isLoading }) {
  return (
    <div className="flex flex-col gap-4 mt-4">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        food.extendedIngredients.map((item) => <Item item={item} />)
      )}
    </div>
  );
}
