import { action } from "./_generated/server";
import { v } from "convex/values";
import { OpenAI } from "openai";
import fs from "fs";
import { SpeechCreateParams } from "openai/resources/audio/speech.mjs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateAudioAction = action({
  args: {
    voice: v.string(),
    input: v.string(),
  },
  handler: async (_, { voice, input }) => {
    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: voice as SpeechCreateParams["voice"],
      input,
    });
    const buffer = await mp3.arrayBuffer();

    return buffer;
  },
});

export const generateThumbnailAction = action({
  args: {
    prompt: v.string(),
  },
  handler: async (_, { prompt }) => {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      n: 1,
      size: "1024x1024",
      response_format: "url",
    });

    const url = response.data?.[0]?.url;

    if (!url) {
      throw new Error("Failed to generate thumbnail");
    }

    const imageResponse = await fetch(url);
    const imageBuffer = await imageResponse.arrayBuffer();

    return imageBuffer;
  },
});
