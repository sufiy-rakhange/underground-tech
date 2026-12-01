const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;

const BASE_URL = "https://www.googleapis.com/youtube/v3";

const CACHE_DURATION = 5 * 60 * 1000;

let cachedVideos = null;
let cacheTimestamp = 0;
let pendingRequest = null;

function convertDurationToSeconds(duration) {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

  if (!match) return 0;

  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);

  return hours * 3600 + minutes * 60 + seconds;
}

// Fetch and process videos
async function fetchRegularVideos() {
  // 1. Get channel uploads playlist
  const channelResponse = await fetch(
    `${BASE_URL}/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`,
  );

  if (!channelResponse.ok) {
    throw new Error("Failed to fetch channel information");
  }

  const channelData = await channelResponse.json();

  const uploadsPlaylistId =
    channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

  if (!uploadsPlaylistId) {
    throw new Error("Uploads playlist not found.");
  }

  // 2. Get latest 50 uploads
  const playlistResponse = await fetch(
    `${BASE_URL}/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${API_KEY}`,
  );

  if (!playlistResponse.ok) {
    throw new Error("Failed to fetch uploaded videos");
  }

  const playlistData = await playlistResponse.json();

  const videoIds = playlistData.items
    .map((item) => item.snippet.resourceId.videoId)
    .join(",");

  if (!videoIds) return [];

  // 3. Get video details
  const videosResponse = await fetch(
    `${BASE_URL}/videos?part=snippet,contentDetails&id=${videoIds}&key=${API_KEY}`,
  );

  if (!videosResponse.ok) {
    throw new Error("Failed to fetch video details");
  }

  const videosData = await videosResponse.json();

  // 4. Filter Shorts and format videos
  return videosData.items
    .filter((video) => {
      const duration = convertDurationToSeconds(video.contentDetails.duration);

      const title = video.snippet.title.toLowerCase();

      return duration >= 180 && !title.includes("#shorts");
    })
    .map((video) => ({
      id: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      thumbnail:
        video.snippet.thumbnails.maxres?.url ||
        video.snippet.thumbnails.high?.url ||
        video.snippet.thumbnails.medium?.url,
      publishedAt: video.snippet.publishedAt,
      duration: video.contentDetails.duration,
      durationSeconds: convertDurationToSeconds(video.contentDetails.duration),
      url: `https://www.youtube.com/watch?v=${video.id}`,
    }));
}

// Public function used by React components
export async function getLatestVideos(maxResults = 6) {
  try {
    const now = Date.now();

    // Return cached videos if available
    if (cachedVideos && now - cacheTimestamp < CACHE_DURATION) {
      return cachedVideos.slice(0, maxResults);
    }

    // Reuse an ongoing request
    if (!pendingRequest) {
      pendingRequest = fetchRegularVideos()
        .then((videos) => {
          cachedVideos = videos;
          cacheTimestamp = Date.now();

          return videos;
        })
        .finally(() => {
          pendingRequest = null;
        });
    }

    const videos = await pendingRequest;

    return videos.slice(0, maxResults);
  } catch (error) {
    console.error("YouTube API Error:", error);
    throw error;
  }
}