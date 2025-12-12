import 'dotenv/config'; 
import express from 'express';
import { spotifyRouter } from './routes/spotifyRouter';

const app = express();

const PORT = 3000;
//const PORT = process.env.PORT || 3000;

// Middlewares
// Add cors middleware later if needed
// Add cookie-parser middleware later if needed
// If I plan to recieve JSON payloads in requests later (POST, PUT etc)
app.use(express.json());

// Routes
app.use('/api/spotify', spotifyRouter);
// Maybe later refactor to have different routers for different services
// Ex api/users, api/spotify/album etc

// Add connection to MongoDB here later

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
