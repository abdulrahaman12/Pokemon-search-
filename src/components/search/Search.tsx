"use client";
import { useEffect, useRef, useState } from "react";
import type { Pokemon } from "../../types/pokemon";
import type { ResourceList } from "../../types/resourceList";
import { useNavigate } from "react-router-dom";
import "../../App.css";
import { useSearchContext } from "../../context/SearchContext";
import { useDebounce } from "../../hooks/useDebounce";

export default function Search() {
  const [suggestions, setSuggestions] = useState<Pokemon[]>([]);
  const pokemonCache = useRef<Pokemon[]>([]);
  const {
    pokemonName,
    setPokemonName,
    setEncounters,
    setCurrentPage,
    setPokemonName: setCtxName,
  } = useSearchContext();
  const navigate = useNavigate();
  const debouncedSearch = useDebounce(pokemonName, 300);
  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=100`)
      .then((response) => response.json())
      .then(({ results }: ResourceList<Pokemon>) => {
        pokemonCache.current = results;
      })
      .catch((error) => {
        console.error("Error fetching Pokémon data:", error);
      });
  }, []);

  useEffect(() => {
    const filteredSuggestions = pokemonCache.current.filter((pokemon) =>
      pokemon.name.includes(pokemonName.toLowerCase())
    );
    if (
      pokemonName.trim() &&
      filteredSuggestions.length > 0 &&
      pokemonName !== filteredSuggestions[0].name
    ) {
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  }, [debouncedSearch]);

  const handleSearch = async (name?: string) => {
    const selected = name || pokemonName;
    if (!selected.trim()) return;

    setCtxName(selected);
    setCurrentPage(1);

    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${selected}/encounters`
    );
    const data = await res.json();
    setEncounters(data);
    navigate("/results");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPokemonName(suggestion);
    handleSearch(suggestion);
    setSuggestions([]);
  };

  return (
    <>
      <div className="flex justify-center items-start mt-10 px-4">
        <div className="relative w-full max-w-2xl">
          <h1 className="flex justify-center text-2xl md:text-3xl lg:text-3xl scroll-m-20 lg:text-2xl font-extrabold tracking-tight">
            Search Pokémon
          </h1>
          <div className="flex m-1">
            <input
              className="inline-flex w-[653px] h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              type="text"
              placeholder="Search pokémon name"
              value={pokemonName}
              onChange={(e) => setPokemonName(e.target.value)}
            />
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium bg-black text-white h-10 px-4 py-2 ml-1 font-['Poppins']"
              onClick={() => handleSearch()}
            >
              Search
            </button>
          </div>
          {pokemonName.trim() && (
            <ul
              className="absolute mt-1 w-full rounded-md border border-gray-200 bg-white 
               shadow-lg z-10 max-h-60 overflow-y-auto"
            >
              {suggestions.map((suggestion) => (
                <li
                  key={suggestion.name}
                  onClick={() => handleSuggestionClick(suggestion.name)}
                  className="cursor-pointer px-4 py-2 text-sm hover:bg-gray-100 transition-colors font-['Poppins']"
                >
                  {suggestion.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
