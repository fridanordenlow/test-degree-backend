import {
  CleanAlbum,
  CleanAlbumReference,
  CleanArtist,
  CleanArtistReference,
  CleanImage,
  CleanPaginated,
  CleanTrack,
} from '../models/spotifyClean';
import { RawAlbum, RawArtist, RawImage, RawPaginated, RawTrack } from '../models/spotifyRaw';
import { getPrimaryImageUrl } from '../utils/spotifyApiUtils';

/* Mapper functions to convert raw Spotify API data to clean application-specific data structures */

export const mapImages = (rawImages: RawImage[]): CleanImage[] => {
  const imagesToClean = rawImages || [];
  return imagesToClean.map((img) => ({
    url: img.url,
    height: img.height,
    width: img.width,
  }));
};

export const mapArtist = (rawArtist: RawArtist): CleanArtist => {
  return {
    id: rawArtist.id,
    name: rawArtist.name || '',
    genres: rawArtist.genres || [],
    images: mapImages(rawArtist.images),
    popularity: rawArtist.popularity || 0,
  };
};

export const mapArtistReference = (rawArtist: RawArtist): CleanArtistReference => {
  return {
    id: rawArtist.id,
    name: rawArtist.name || '',
  };
};

export const mapAlbum = (rawAlbum: RawAlbum): CleanAlbum => {
  const rawTracksListContainer = rawAlbum.tracks || { items: [] };

  return {
    id: rawAlbum.id,
    title: rawAlbum.name || '',
    artists: (rawAlbum.artists || []).map(mapArtistReference),
    type: rawAlbum.album_type || 'unknown',
    images: mapImages(rawAlbum.images),
    releaseDate: rawAlbum.release_date || '',
    totalTracks: rawAlbum.total_tracks || 0,
    tracks: (rawTracksListContainer.items || []).map(mapTrack),
    genres: rawAlbum.genres || [],
    label: rawAlbum.label || '',
    popularity: rawAlbum.popularity || 0,
  };
};

export const mapAlbumsReference = (rawAlbum: RawAlbum): CleanAlbumReference => {
  return {
    id: rawAlbum.id,
    title: rawAlbum.name || '',
    artists: (rawAlbum.artists || []).map(mapArtistReference),
    imageUrl: getPrimaryImageUrl(rawAlbum.images),
    type: rawAlbum.album_type || 'unknown',
  };
};

// This function takes the raw paginated response and maps it to my clean paginated response structure
export const mapPaginatedAlbums = (rawResponse: RawPaginated<RawAlbum>): CleanPaginated<CleanAlbum> => {
  const items = rawResponse.items || [];
  const cleanItems = items.map(mapAlbum);

  // This is how the CleanAlbum now looks like
  return {
    items: cleanItems,
    pagination: {
      limit: rawResponse.limit || 0,
      offset: rawResponse.offset || 0,
      total: rawResponse.total || 0,
    },
  };
};

export const mapTrack = (rawTrack: RawTrack): CleanTrack => {
  return {
    id: rawTrack.id,
    title: rawTrack.name || '',
    artists: (rawTrack.artists || []).map(mapArtistReference),
    durationMs: rawTrack.duration_ms || 0,
    previewUrl: rawTrack.preview_url || null,
    trackNumber: rawTrack.track_number || 0,

    // Only add 'album' if rawTrack.album actually exists in the raw data
    // It depends if it's used in album tracks or standalone track fetches
    ...(rawTrack.album && { album: mapAlbumsReference(rawTrack.album) }),
  };
};

// Is this one redundant now?
// export const mapNewReleases = (rawNewRels: RawNewReleases): CleanNewReleases => {
//   const releaseData = rawNewRels.albums || { items: [] };

//   const rawItems = releaseData.items || [];

//   console.log('Mapping new releases:', releaseData);
//   return {
//     items: rawItems.map(mapAlbums),

//     pagination: {
//       limit: releaseData.limit || 0,
//       offset: releaseData.offset || 0,
//       total: releaseData.total || 0,
//     },
//   };
// };
