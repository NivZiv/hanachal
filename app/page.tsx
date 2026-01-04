import Site from "@/components/Site";

type Video = {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
};

async function getYoutubeData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/youtube`, { cache: "no-store" });
  if (!res.ok) return { latest: null as Video | null, videos: [] as Video[], total: 0 };

  return res.json() as Promise<{ latest: Video | null; videos: Video[]; total: number }>;
}

export default async function Page() {
  const siteName = process.env.SITE_NAME ?? "eBay HaNachal - אבי הנחל";
  const youtubeUrl = process.env.YOUTUBE_HANDLE_URL ?? "https://www.youtube.com/@eBayHaNachal";

  const data = await getYoutubeData();
  const latest = data.latest;
  const rest = latest ? data.videos.filter((v) => v.id !== latest.id) : data.videos;

  return <Site latest={latest} rest={rest} siteName={siteName} youtubeUrl={youtubeUrl} />;
}
