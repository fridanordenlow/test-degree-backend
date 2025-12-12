// src/global.d.ts

// Doesn't work
declare namespace NodeJS {
  interface ProcessEnv {
    SPOTIFY_CLIENT_ID: string;
    SPOTIFY_CLIENT_SECRET: string;

    SPOTIFY_AUTH_URL: string;
    SPOTIFY_API_BASE_URL: string;

    // Serverporten (om du använder den)
    // PORT?: string;
  }
}
