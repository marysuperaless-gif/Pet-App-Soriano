
import { useState } from "react";

import Header from "./components/header";
import DogSearch from "./components/searchBar";
import DogCard from "./components/dogCard";

import {
  fetchDogByBreed,
  fetchRandomDog,
} from "./data/Api";

import type { Dog } from "./types/dogs";

import "./App.css";

function App() {
  const [dog, setDog] = useState<Dog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (breed: string) => {
    setLoading(true);
    setError("");
    setDog(null);

    try {
      const result = breed
        ? await fetchDogByBreed(breed)
        : await fetchRandomDog();

      setDog(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero-section">

          <h1>
            There's a dog
            <br />
            <span>for every mood.</span>
          </h1>

          <p className="hero-description">
            Sniff around different breeds, learn their quirks,
            and find a pup worth obsessing over.
          </p>

          <DogSearch
            onSearch={handleSearch}
            loading={loading}
          />

          <span className="search-hint">
            A WHOLE LOT OF WOOF, A WHOLE LOT OF LOVE.
          </span>
        </section>

        <section className="result-section">
          {loading && (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Let's find that pup...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}

          {dog && !loading && <DogCard dog={dog} />}

          {!dog && !loading && !error && (
            <div className="empty-state">
              <svg className="empty-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 5.8a5 5 0 00-7.1 0L12 6.9l-1.1-1.1a5 5 0 00-7.1 7.1l1.1 1.1L12 21l7.1-7.1 1.1-1.1a5 5 0 000-7z" />
              </svg>
              <p>
                Someone wonderful is waiting to say hello.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
