"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import type { Encounter } from "../types/encounters";
import type { ReactNode } from "react";

interface SearchContextType {
  pokemonName: string;
  setPokemonName: (name: string) => void;
  encounters: Encounter[];
  setEncounters: (enc: Encounter[]) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchContextProvider({ children }: { children: ReactNode }) {
  const [pokemonName, setPokemonName] = useState<string>(
    () => localStorage.getItem("pokemonName") || ""
  );
  const [encounters, setEncounters] = useState<Encounter[]>(() => {
    const saved = localStorage.getItem("encounters");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentPage, setCurrentPage] = useState<number>(
    () => Number(localStorage.getItem("currentPage")) || 1
  );

  useEffect(() => {
    localStorage.setItem("pokemonName", pokemonName);
  }, [pokemonName]);

  useEffect(() => {
    localStorage.setItem("encounters", JSON.stringify(encounters));
  }, [encounters]);
  useEffect(() => {
    localStorage.setItem("currentPage ", String(currentPage));
  }, [currentPage]);

  return (
    <SearchContext.Provider
      value={{
        pokemonName,
        setPokemonName,
        encounters,
        setEncounters,
        currentPage,
        setCurrentPage,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchContext() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearchContext must be inside SearchProvider");
  return ctx;
}
