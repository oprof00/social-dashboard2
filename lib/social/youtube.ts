import { google } from 'googleapis';

export async function getYouTubeStats(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });

  const youtube = google.youtube({ version: 'v3', auth });

  const response = await youtube.channels.list({
    part: ['statistics', 'snippet'],
    mine: true,
  });

  return response.data.items?.[0];
}