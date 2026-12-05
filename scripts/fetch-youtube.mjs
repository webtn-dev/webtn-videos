
import { mkdir, writeFile } from "node:fs/promises";

const apiKey = process.env.YOUTUBE_API_KEY;
const handle = process.env.YOUTUBE_CHANNEL_HANDLE || "@forumwebtn";
const apiBase = "https://www.googleapis.com/youtube/v3";

if (!apiKey) {
  throw new Error("Missing YOUTUBE_API_KEY environment secret.");
}

async function youtube(endpoint, params) {
  const url = new URL(`${apiBase}/${endpoint}`);

  for (const [key, value] of Object.entries({
    ...params,
    key: apiKey
  })) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `YouTube API ${response.status}: ${
        data.error?.message || response.statusText
      }`
    );
  }

  return data;
}

// 1. Get channel information and uploads playlist
const channelData = await youtube("channels", {
  part: "snippet,contentDetails",
  forHandle: handle
});

const channel = channelData.items?.[0];

if (!channel) {
  throw new Error(`No YouTube channel found for ${handle}`);
}

const uploadsPlaylistId =
  channel.contentDetails.relatedPlaylists.uploads;

// 2. Get the latest uploaded videos
const playlistData = await youtube("playlistItems", {
  part: "snippet,contentDetails",
  playlistId: uploadsPlaylistId,
  maxResults: 50
});

const videoIds = (playlistData.items || [])
  .map(item => item.contentDetails?.videoId)
  .filter(Boolean);

// 3. Get detailed video information
let details = [];

if (videoIds.length) {
  const videoData = await youtube("videos", {
    part: "snippet,contentDetails,statistics",
    id: videoIds.join(",")
  });

  details = videoData.items || [];
}

// 4. Prepare public JSON data
const videos = details.map(video => {
  const thumbnails = video.snippet?.thumbnails || {};

  const thumbnail =
    thumbnails.maxres?.url ||
    thumbnails.standard?.url ||
    thumbnails.high?.url ||
    thumbnails.medium?.url ||
    thumbnails.default?.url ||
    null;

  return {
    id: video.id,
    title: video.snippet?.title || "",
    description: video.snippet?.description || "",
    publishedAt: video.snippet?.publishedAt || null,
    thumbnail,
    duration: video.contentDetails?.duration || null,
    viewCount: Number(video.statistics?.viewCount || 0),
    url: `https://www.youtube.com/watch?v=${video.id}`
  };
});

const output = {
  channel: {
    id: channel.id,
    title: channel.snippet?.title || "",
    handle,
    url: `https://www.youtube.com/${handle}`
  },
  fetchedAt: new Date().toISOString(),
  videoCount: videos.length,
  videos
};

// 5. Save JSON file
await mkdir("public", { recursive: true });

await writeFile(
  "public/videos.json",
  JSON.stringify(output, null, 2) + "\n",
  "utf8"
);

console.log(`Saved ${videos.length} videos from ${handle}.`);
