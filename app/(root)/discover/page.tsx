"use client";

import EmptyState from "@/components/EmptyState";
import PodcastCard from "@/components/PodcastCard";
import LoaderSpinner from "@/components/LoaderSpinner";
import Searchbar from "@/components/Searchbar";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

const Discover = ({ searchParams }: { searchParams: { search?: string } }) => {
  const podcastsData = useQuery(api.podcasts.getPodcastBySearch, {
    search: searchParams.search || "",
  });

  return (
    <div className="flex flex-col gap-5">
      <Searchbar />
      <div className="flex flex-col gap-9">
        <h1 className="text-20 font-bold text-white-1">
          {!searchParams.search
            ? "Discover Trending Podcasts"
            : `Search results for: `}
          {searchParams.search && (
            <span className="text-orange-1">{searchParams.search}</span>
          )}
        </h1>
        {podcastsData ? (
          <>
            {podcastsData.length > 0 ? (
              <div className="podcast_grid">
                {podcastsData.map((podcast) => (
                  <PodcastCard
                    key={podcast._id}
                    imageURL={podcast.imageUrl || ""}
                    title={podcast.podcastTitle}
                    description={podcast.podcastDescription}
                    podcastId={podcast._id}
                  />
                ))}
              </div>
            ) : (
              <EmptyState title="No podcasts found" />
            )}
          </>
        ) : (
          <LoaderSpinner />
        )}
      </div>
    </div>
  );
};

export default Discover;
