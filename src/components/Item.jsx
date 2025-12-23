export default function Item({ item }) {
  return ( 
    <div className="flex justify-center items-center shadow-[0px_0px_8px_rgb(0,0,0,0.1)] p-4 gap-3 rounded-md">
      <img
        src={"https://spoonacular.com/cdn/ingredients_100x100/" + item.image}
        alt=""
      />
      <h4>
        {item.name} - {item.amount} {item.unit}
      </h4>
    </div>
  );
}
