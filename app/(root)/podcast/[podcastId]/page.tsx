"use client";

import React from "react";
import Image from "next/image";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import PodcastDetailPlayer from "@/components/PodcastDetailPlayer";
import LoaderSpinner from "@/components/LoaderSpinner";
import PodcastCard from "@/components/PodcastCard";
import EmptyState from "@/components/EmptyState";
import { useUser } from "@clerk/nextjs";

const PodcastDetails = ({
  params,
}: {
  params: { podcastId: Id<"podcasts"> };
}) => {
  const { user } = useUser();

  const podcast = useQuery(api.podcasts.getPodcastById, {
    podcastId: params.podcastId,
  });

  const similarPodcasts = useQuery(api.podcasts.getPodcastByVoiceType, {
    podcastId: params.podcastId,
  });

  const isOwner = user?.id === podcast?.authorId;

  if (!podcast || !similarPodcasts) return <LoaderSpinner />;

  return (
    <section className="flex w-full flex-col">
      <header className="mt-9 flex items-center justify-between">
        <h1 className="text-20 font-bold text-white-1">Currently Playing</h1>
        <figure className="flex gap-3">
          <Image
            src={"/icons/headphone.svg"}
            alt={"headphone"}
            width={40}
            height={40}
          />
          <h2 className="text-16 font-bold text-white-1">
            {podcast?.views || 0} views
          </h2>
        </figure>
      </header>
      <PodcastDetailPlayer
        {...podcast}
        audioUrl={podcast.audioUrl || ""}
        imageUrl={podcast.imageUrl || ""}
        imageStorageId={podcast.imageStorageId || ("" as any)}
        audioStorageId={podcast.audioStorageId || ("" as any)}
        podcastId={podcast._id}
        isOwner={isOwner}
      />
      <p className="text-white-2 text-16 pb-8 pt-[45px] font-medium max-md:text-center">
        {podcast?.podcastDescription}
      </p>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-18 font-bold text-white-1">Transcription</h1>
          <p className="text-16 font-medium text-white-2">
            {podcast?.voicePrompt}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-18 font-bold text-white-1">Thumbnail Prompt</h1>
          <p className="text-16 font-medium text-white-2">
            {podcast?.imagePrompt}
          </p>
        </div>
      </div>
      <section className="mt-8 flex flex-col gap-5">
        <h1 className="text-20 font-bold text-white-1">Similar Podcasts</h1>
      </section>
      {similarPodcasts && similarPodcasts.length > 0 ? (
        <div className="podcast_grid">
          {similarPodcasts.map((podcast) => (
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
        <>
          <EmptyState
            title="No similar podcasts found"
            buttonLink="/discover"
            buttonText="Discover more podcasts"
          />
        </>
      )}
    </section>
  );
};

export default PodcastDetails;
