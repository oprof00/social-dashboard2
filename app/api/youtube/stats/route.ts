import { google } from 'googleapis';
import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";
// Itt figyelj, hogy az útvonal pontos legyen a te auth fájlodhoz:
import { authOptions } from "@/lib/auth"; 

export async function GET() {
  const session: any = await getServerSession(authOptions);

  if (!session || !session.accessToken) {
    return NextResponse.json({ error: "Nincs hozzáférés" }, { status: 401 });
  }

  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: session.accessToken });

  const youtube = google.youtube({ version: 'v3', auth });

  try {
    const response = await youtube.channels.list({
      part: ['statistics', 'snippet'],
      mine: true,
    });

    return NextResponse.json(response.data.items?.[0] || { error: "Nincs csatorna" });
  } catch (error) {
    return NextResponse.json({ error: "API hiba" }, { status: 500 });
  }
}