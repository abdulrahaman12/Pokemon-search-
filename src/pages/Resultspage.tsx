"use client";
import Paginator from "../components/paginator/paginator";
import Results from "../components/results/Results";
import { useSearchContext } from "../context/SearchContext";

export default function ResultsPage() {
  const { encounters, currentPage, setCurrentPage } = useSearchContext();
  const pageSize = 10;
  const totalPages = Math.ceil(encounters.length / pageSize);
  const start = (currentPage - 1) * pageSize;
  const pagedEncounters = encounters.slice(start, start + pageSize);

  return (
    <>
      <Results encounters={pagedEncounters} />
      <Paginator
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
