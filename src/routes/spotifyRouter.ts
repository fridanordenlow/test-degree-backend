import { Router, Response } from 'express';
import { attachAccessToken, AuthenticatedRequest } from '../middlewares/authMiddleware';
import {
  fetchAlbum,
  fetchArtist,
  fetchArtistAlbums,
  fetchNewReleases,
  fetchTrack,
  proxySpotifyRequest,
} from '../controllers/spotifyController';

export const spotifyRouter = Router();

spotifyRouter.get('/artists/:id', attachAccessToken, fetchArtist);
spotifyRouter.get('/artists/:id/albums', attachAccessToken, fetchArtistAlbums);
spotifyRouter.get('/albums/:id', attachAccessToken, fetchAlbum);
spotifyRouter.get('/tracks/:id', attachAccessToken, fetchTrack);
spotifyRouter.get('/new-releases', attachAccessToken, fetchNewReleases);

// spotifyRouter.get('/artists/:id', attachAccessToken, async (req: AuthenticatedRequest, res: Response) => {
//   const { id } = req.params;
//   await proxySpotifyRequest(req, res, `/artists/${id}`);
// });

// spotifyRouter.get('/artists/:id/albums', attachAccessToken, async (req: AuthenticatedRequest, res: Response) => {
//   const { id } = req.params;
//   await proxySpotifyRequest(req, res, `/artists/${id}/albums`);
// });

// spotifyRouter.get('/albums/:id', attachAccessToken, async (req: AuthenticatedRequest, res: Response) => {
//   const { id } = req.params;
//   await proxySpotifyRequest(req, res, `/albums/${id}`);
// });

// spotifyRouter.get('/tracks/:id', attachAccessToken, async (req: AuthenticatedRequest, res: Response) => {
//   const { id } = req.params;
//   await proxySpotifyRequest(req, res, `/tracks/${id}`);
// });

// My defined api endpoint for new releases

// spotifyRouter.get('/new-releases', attachAccessToken, async (req: AuthenticatedRequest, res: Response) => {
//   // Spotify's endpoint for new releases
//   await proxySpotifyRequest(req, res, '/browse/new-releases');
// });

// Hämta Artistdetaljer - GET /api/spotify/artists/{id}
// Hämta Albumdetaljer - GET /api/spotify/albums/{id}
// Hämta Låtdetaljer - GET /api/spotify/tracks/{id}

// Hämta Albumslåtar - GET /api/spotify/albums/{id}/tracks
// Hämta Artists Album - GET /api/spotify/artists/{id}/albums

// Generell Sökning - GET /api/spotify/search
// Landningssida/Nytt - GET /api/spotify/browse/new-releases
