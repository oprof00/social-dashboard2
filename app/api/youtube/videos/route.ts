import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getYouTubeClient } from "@/lib/youtube";
import { NextResponse } from "next/server";

export async function GET() {
  const session: any = await getServerSession(authOptions);
  if (!session?.accessToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const youtube = getYouTubeClient(session.accessToken);

  try {
    // 1. Először le kell kérnünk a csatornád "Uploads" lejátszási listájának az ID-ját
    const channelRes = await youtube.channels.list({
      part: ['contentDetails'],
      mine: true,
    });

    const uploadsPlaylistId = channelRes.data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

    if (!uploadsPlaylistId) {
      return NextResponse.json({ error: "Nem található feltöltési lista" }, { status: 404 });
    }

    // 2. Lekérjük a videókat ebből a listából (max 50-et egyszerre)
    const playlistRes = await youtube.playlistItems.list({
      part: ['snippet', 'contentDetails'],
      playlistId: uploadsPlaylistId,
      maxResults: 50, // Itt növelheted a számot (maximum 50)
    });

    // Átalakítjuk a formátumot, hogy kompatibilis maradjon a korábbi frontend kóddal
    const videos = playlistRes.data.items?.map(item => ({
      id: { videoId: item.contentDetails?.videoId },
      snippet: item.snippet
    }));

    return NextResponse.json(videos || []);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "API hiba" }, { status: 500 });
  }
}