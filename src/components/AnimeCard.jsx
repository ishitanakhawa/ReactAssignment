import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useWatchlist } from "../context/WatchlistContext";
import { Plus, Check } from "lucide-react";

const AnimeCard = ({ anime }) => {
  const { watchlist, addToWatchlist } = useWatchlist();

  const isAdded = watchlist.some((item) => item.id === anime.id);

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-2xl hover:shadow-purple-500/20 bg-white/10 backdrop-blur-md border border-white/20 hover:border-purple-400/50">
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={anime.image}
          alt={anime.title}
          className="h-full w-full object-cover transition-transform hover:scale-105 duration-300"
        />
      </div>
      <CardHeader className="p-4 flex-1">
        <CardTitle className="line-clamp-1 text-lg text-white">
          {anime.title}
        </CardTitle>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {anime.genre.map((g) => (
            <Badge
              key={g}
              variant="outline"
              className="text-xs bg-purple-500/30 text-purple-200 border-purple-400/50"
            >
              {g}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-sm text-purple-200/70 font-medium">
          {anime.episodes} Episodes
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 mt-auto">
        <Button
          onClick={() => addToWatchlist(anime)}
          disabled={isAdded}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
          variant={isAdded ? "secondary" : "default"}
        >
          {isAdded ? (
            <>
              <Check className="mr-2 h-4 w-4" /> Added
            </>
          ) : (
            <>
              <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AnimeCard;
