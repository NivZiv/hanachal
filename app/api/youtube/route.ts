import { NextResponse } from "next/server";

const API_KEY = process.env.YOUTUBE_API_KEY!;
const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID!;

type Video = {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
};

async function fetchAllVideos(maxPages = 8): Promise<Video[]> {
  const out: Video[] = [];
  let pageToken: string | undefined;

  for (let i = 0; i < maxPages; i++) {
    const url = new URL("https://www.googleapis.com/youtube/v3/search");
    url.searchParams.set("key", API_KEY);
    url.searchParams.set("channelId", CHANNEL_ID);
    url.searchParams.set("part", "snippet");
    url.searchParams.set("order", "date");
    url.searchParams.set("type", "video");
    url.searchParams.set("maxResults", "50");
    if (pageToken) url.searchParams.set("pageToken", pageToken);

    const res = await fetch(url.toString(), {
      next: { revalidate: 300 }, // כל 5 דקות
    });

    if (!res.ok) throw new Error(`YouTube API error: ${res.status}`);
    const data = await res.json();

    for (const item of data.items ?? []) {
      const id = item?.id?.videoId;
      const sn = item?.snippet;
      if (!id || !sn) continue;

      out.push({
        id,
        title: sn.title,
        publishedAt: sn.publishedAt,
        thumbnail:
          sn.thumbnails?.maxres?.url ||
          sn.thumbnails?.high?.url ||
          sn.thumbnails?.medium?.url ||
          sn.thumbnails?.default?.url ||
          "",
      });
    }

    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }

  return out;
}

export async function GET() {
  try {
    if (!API_KEY || !CHANNEL_ID) {
      return NextResponse.json(
        { error: "Missing YOUTUBE_API_KEY or YOUTUBE_CHANNEL_ID" },
        { status: 400 }
      );
    }

    const videos = await fetchAllVideos();
    const latest = videos[0] ?? null;

    return NextResponse.json({ latest, videos, total: videos.length });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}
