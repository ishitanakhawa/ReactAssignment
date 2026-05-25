import React from "react";
import { useWatchlist } from "../context/WatchlistContext";
import { Badge } from "@/components/ui/badge";
import { Film } from "lucide-react";

const Navbar = () => {
  const { totalEpisodes } = useWatchlist();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/10 backdrop-blur-md supports-[backdrop-filter]:bg-white/5 shadow-lg">
      <div className="container flex h-16 max-w-screen-2xl items-center px-4 mx-auto justify-between">
        <div className="flex items-center gap-3">
          <Film className="h-7 w-7 text-purple-400" />
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            AnimeWorld
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-purple-200">
              Queued Episodes:
            </span>
            <Badge
              variant="secondary"
              className="text-sm px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
            >
              {totalEpisodes}
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
