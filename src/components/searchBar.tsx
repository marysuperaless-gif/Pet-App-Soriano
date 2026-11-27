
import { useState } from "react";
import type { FormEvent } from "react";

interface DogSearchProps {
  onSearch: (breed: string) => void;
  loading: boolean;
}

const DogSearch = ({ onSearch, loading }: DogSearchProps) => {
  const [breed, setBreed] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(breed.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="5.75" />
          <path d="M15 15l4.2 4.2" />
        </svg>

        <input
          type="text"
          placeholder="Which floof are we fetching today?"
          value={breed}
          onChange={(event) => setBreed(event.target.value)}
          disabled={loading}
          aria-label="Search dog breed"
        />

        {breed && (
          <button
            type="button"
            className="clear-button"
            onClick={() => setBreed("")}
            aria-label="Clear search"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </button>
        )}
      </div>

      <button
        type="submit"
        className="fetch-button"
        disabled={loading}
      >
        {loading ? "LOOKING..." : "FETCH"}
     
      </button>
    </form>
  );
};

export default DogSearch;
