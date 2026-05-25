import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AnimeCard from "./components/AnimeCard";
import Watchlist from "./components/Watchlist";
import mockAnimeData from "./data/anime.json";

function App() {
  const [animes, setAnimes] = useState([]);

  useEffect(() => {
    // Simulate fetching data
    setAnimes(mockAnimeData);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 font-sans antialiased">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-screen-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                Discover Anime
              </h2>
              <p className="text-purple-200/70">
                Explore amazing shows and create your ultimate watchlist.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {animes.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Watchlist />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
