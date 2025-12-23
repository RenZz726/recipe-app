import { useEffect } from "react";
import { useState } from "react";
const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = import.meta.env.VITE_API_KEY.trim();

export default function SearchBar({ foodData, setFoodData }) {
  const [query, setQuery] = useState("pasta");

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`${URL}?query=pasta&apiKey=${API_KEY}`);
      const data = await res.json();
      setFoodData(data.results);
      console.log(data.results);
    }
    fetchData();
  }, [query]);

  return (
    <div className="my-5 flex justify-center">
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        className="border-b-1 text-lg"
        type="text"
      />
    </div>
  );
}
