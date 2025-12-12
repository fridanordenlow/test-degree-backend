// spotifyClean.ts

export interface CleanImage {
  url: string;
  height: number;
  width: number;
}

export interface CleanArtistReference {
  id: string;
  name: string;
}

export interface CleanArtist {
  id: string;
  name: string;
  genres: string[]; // Can be empty array
  images: CleanImage[];
  popularity: number;
}

export interface CleanTrack {
  id: string;
  title: string;
  artists: CleanArtistReference[];
  album?: CleanAlbumReference;
  durationMs: number;
  previewUrl: string | null; // To be able to play 30 sec previews
  trackNumber: number;
}

export interface CleanAlbumReference {
  id: string;
  title: string;
  artists: CleanArtistReference[];
  imageUrl: string;
  type: 'album' | 'single' | 'compilation' | 'unknown';
}

export interface CleanAlbum {
  id: string;
  title: string;
  artists: CleanArtistReference[]; // CleanArtistReference or CleanArtist?
  type: 'album' | 'single' | 'compilation' | 'unknown';
  images: CleanImage[];
  releaseDate: string;
  totalTracks: number;
  tracks: CleanTrack[];
  genres: string[];
  label: string;
  popularity: number;
}

export interface CleanPaginated<T> {
  items: T[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
  };
}

export type CleanNewReleases = CleanPaginated<CleanAlbum>;
export type CleanArtistAlbumsResponse = CleanPaginated<CleanAlbum>;

// export interface CleanNewReleases {
//   items: CleanAlbum[];
//   pagination: {
//     limit: number;
//     offset: number;
//     total: number;
//   };
// }
