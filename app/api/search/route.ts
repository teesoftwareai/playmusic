import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (q.length < 3) return NextResponse.json({ items: [] });
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return NextResponse.json({ error: "ยังไม่ได้ตั้งค่า YOUTUBE_API_KEY" }, { status: 503 });
  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.search = new URLSearchParams({ part: "snippet", type: "video", videoCategoryId: "10", maxResults: "12", q, key }).toString();
  try {
    const response = await fetch(url, { next: { revalidate: 30 } });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.error?.message || "ค้นหา YouTube ไม่สำเร็จ" }, { status: response.status });
    const items = (data.items || []).map((item: any) => ({
      id: item.id.videoId, title: item.snippet.title,
      channel: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
      publishedAt: item.snippet.publishedAt
    }));
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: "เชื่อมต่อ YouTube ไม่สำเร็จ" }, { status: 502 });
  }
}