import React, { createContext, useContext, useState } from 'react';

const WatchlistContext = createContext();

export const useWatchlist = () => {
  return useContext(WatchlistContext);
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = (anime) => {
    if (!watchlist.find((item) => item.id === anime.id)) {
      setWatchlist([...watchlist, anime]);
    }
  };

  const removeFromWatchlist = (animeId) => {
    setWatchlist(watchlist.filter((item) => item.id !== animeId));
  };

  const totalEpisodes = watchlist.reduce((total, anime) => total + anime.episodes, 0);

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, totalEpisodes }}>
      {children}
    </WatchlistContext.Provider>
  );
};
