import { unstable_cache } from "next/cache";
import snapshot from "@/content/youtube-videos.json";

// The channel's uploads, read from the public uploads playlist (no API key)
// and cached for an hour; the committed snapshot stands in when YouTube is
// slow or changes its markup. Shorts are told apart by length: every upload
// under two minutes on this channel is a Short, every longer one is not
// (checked against youtube.com/shorts/<id> for all 64 uploads, 2026-12-13).

export type ChannelVideo = { id: string; title: string; duration: string; short: boolean };

type Raw = { id: string; title: string; duration: string };

const seconds = (d: string) => d.split(":").reduce((total, part) => total * 60 + Number(part), 0);
const withKind = (videos: Raw[]): ChannelVideo[] => videos.map((v) => ({ ...v, short: seconds(v.duration) < 120 }));

async function readUploads(): Promise<ChannelVideo[]> {
  const fallback = withKind(snapshot);
  try {
    const response = await fetch("https://www.youtube.com/playlist?list=UUEf_11HyVjxkG5kcgtlthbQ", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return fallback;
    const html = await response.text();
    const data = html.match(/var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/);
    if (!data) return fallback;
    const tabs = JSON.parse(data[1]).contents.twoColumnBrowseResultsRenderer.tabs;
    const sections = tabs[0].tabRenderer.content.sectionListRenderer.contents;
    const videos: Raw[] = [];
    for (const section of sections) {
      for (const item of section.itemSectionRenderer?.contents ?? []) {
        const video = item.lockupViewModel;
        const id: unknown = video?.contentId;
        const title: unknown = video?.metadata?.lockupMetadataViewModel?.title?.content;
        const duration = JSON.stringify(video?.contentImage ?? {}).match(/"text":"(\d+:\d{2}(?::\d{2})?)"/)?.[1];
        if (typeof id === "string" && /^[\w-]{11}$/.test(id) && typeof title === "string" && duration) videos.push({ id, title, duration });
      }
    }
    return videos.length ? withKind(videos) : fallback;
  } catch {
    return fallback;
  }
}

export const channelVideos = unstable_cache(readUploads, ["ataberk-youtube-uploads-v2"], { revalidate: 3600 });
