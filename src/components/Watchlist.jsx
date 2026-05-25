import React from "react";
import { useWatchlist } from "../context/WatchlistContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  if (watchlist.length === 0) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border border-white/20 border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center text-purple-200/70">
          <p>Your watchlist is empty.</p>
          <p className="text-sm mt-1">Add some shows from the catalog!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/10 backdrop-blur-md border border-white/20">
      <CardHeader>
        <CardTitle className="text-white bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
          My Watchlist
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {watchlist.map((anime) => (
          <div
            key={anime.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/10 transition-colors border border-white/10 hover:border-purple-400/50"
          >
            <div className="h-16 w-16 md:h-12 md:w-12 flex-shrink-0 rounded overflow-hidden">
              <img
                src={anime.image}
                alt={anime.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm md:text-base truncate text-white">
                {anime.title}
              </h4>
              <p className="text-xs text-purple-200/70">
                {anime.episodes} Episodes
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-pink-400 hover:text-pink-500 hover:bg-pink-500/10"
              onClick={() => removeFromWatchlist(anime.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default Watchlist;
