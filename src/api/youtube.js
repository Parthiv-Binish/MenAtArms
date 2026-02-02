const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_ID = "UCOOO1SCYZkaUXfTkrdE_A2A";

export async function getChannelStats() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${API_KEY}`
  );
  const data = await res.json();
  return data.items[0].statistics;
}

export async function getLatestVideos() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=6&type=video&order=date&key=${API_KEY}`
  );
  const data = await res.json();
  return data.items;
}
