import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getYouTubeClient } from "@/lib/youtube";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get("videoId");

  const session: any = await getServerSession(authOptions);
  if (!session?.accessToken || !videoId) return NextResponse.json({ error: "Hiányzó adatok" }, { status: 400 });

  const youtube = getYouTubeClient(session.accessToken);

  try {
    const res = await youtube.videos.list({
      part: ['statistics', 'snippet'],
      id: [videoId],
    });
    return NextResponse.json(res.data.items?.[0] || {});
  } catch (err) {
    return NextResponse.json({ error: "Hiba" }, { status: 500 });
  }
}