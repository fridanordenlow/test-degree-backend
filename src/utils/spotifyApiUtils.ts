import { RawImage } from '../models/spotifyRaw';

const API_BASE_URL = process.env['SPOTIFY_API_BASE_URL'] as string;

export const fetchSpotifyData = async <T>(token: string, endpointPath: string): Promise<T> => {
  const spotifyUrl = `${API_BASE_URL}${endpointPath}`;

  try {
    const response = await fetch(spotifyUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Spotify API Error ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();
    // console.log('Fetched Spotify data:', data);
    return data as T;
  } catch (error: any) {
    console.error('Error fetching Spotify data:', error.message);
    throw new Error('Could not complete request to Spotify API');
  }
};

export const getPrimaryImageUrl = (rawImages: RawImage[]): string => {
  const images = rawImages || [];
  return images[0]?.url || '';
};

// Could be renamed to forwardRequestToSpotify, sendSpotifyRequest, fetchFromSpotifyApi or spotifyApiProxyHandler
// export const proxySpotifyRequest = async (req: AuthenticatedRequest, res: Response, endpointPath: string) => {
//   const token = req.spotifyToken;
//   const spotifyUrl = `${API_BASE_URL}${endpointPath}`;

//   try {
//     // Add future caching logic here (Mongo DB)

//     const response = await fetch(spotifyUrl, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       },
//     });

//     if (!response.ok) {
//       const statusCode = response.status as number;
//       return res.status(statusCode).json({
//         error: `Spotify API Error ${statusCode}`,
//         details: await response.text(),
//       });
//     }

//     const data = await response.json();
//     // Add future caching logic here (Mongo DB)
//     return res.json(data);
//   } catch (error: any) {
//     console.error('Error proxying Spotify request:', error.message);
//     return res.status(500).json({
//       error: 'Internal Server Error',
//       details: 'Could not complete request to Spotify API',
//     });
//   }
// };
